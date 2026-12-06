import { appendFileSync, readFileSync, writeFileSync } from 'node:fs';
import { join, resolve } from 'node:path';

import {
  LOCKED_CATALOG_MINIMUMS,
  type IamCatalogMinimums,
} from '../iam-data/catalog.js';
import { readIamCatalog } from '../iam-data/generator.js';
import {
  IAM_DATA_PACKAGE,
  installedIamDataDirectory,
} from './iam-data.js';

interface InstalledPackageJson {
  readonly version?: string;
}

export interface IamDataReport {
  readonly actionCount: number;
  readonly serviceCount: number;
  readonly version: string;
}

export interface IamDataReportDestinations {
  readonly githubOutputPath?: string;
  readonly githubSummaryPath?: string;
}

export function createIamDataReport(
  repositoryRoot: string,
  minimums: IamCatalogMinimums = LOCKED_CATALOG_MINIMUMS,
): IamDataReport {
  const resolvedRepository = resolve(repositoryRoot);
  const installedPackagePath = join(
    resolvedRepository,
    'node_modules',
    IAM_DATA_PACKAGE,
    'package.json',
  );
  const installedPackage = JSON.parse(
    readFileSync(installedPackagePath, 'utf8'),
  ) as InstalledPackageJson;
  if (installedPackage.version === undefined) {
    throw new Error(`Installed ${IAM_DATA_PACKAGE} package metadata is missing a version`);
  }

  const catalog = readIamCatalog(installedIamDataDirectory(resolvedRepository), minimums);
  return {
    actionCount: catalog.actions.length,
    serviceCount: Object.keys(catalog.serviceDocSlugs).length,
    version: installedPackage.version,
  };
}

export function updateIamCatalogReadme(
  readmePath: string,
  releaseVersion: string,
  report: IamDataReport,
): void {
  const readme = readFileSync(readmePath, 'utf8');
  const catalogBlock = /^(<!-- release-iam-catalog:start -->)(\r?\n)[\s\S]*?^(<!-- release-iam-catalog:end -->)$/m;
  if (!catalogBlock.test(readme)) {
    throw new Error(`Missing IAM catalog markers in ${readmePath}`);
  }

  const actionCount = report.actionCount.toLocaleString('en-US');
  const serviceCount = report.serviceCount.toLocaleString('en-US');
  const summary = `As of release v${releaseVersion}, the action bundle includes ` +
    `${actionCount} IAM actions across ${serviceCount} AWS services.`;
  const updated = readme.replace(catalogBlock, `$1$2${summary}$2$3`);
  if (updated !== readme) {
    writeFileSync(readmePath, updated, 'utf8');
  }
}

export function writeIamDataReport(
  report: IamDataReport,
  destinations: IamDataReportDestinations,
): void {
  if (destinations.githubOutputPath !== undefined) {
    appendFileSync(
      destinations.githubOutputPath,
      `version=${report.version}\naction_count=${report.actionCount}\nservice_count=${report.serviceCount}\n`,
    );
  }
  if (destinations.githubSummaryPath !== undefined) {
    appendFileSync(
      destinations.githubSummaryPath,
      [
        '## Locked IAM catalog',
        '',
        '| Package | Version | Actions | Services |',
        '| --- | --- | ---: | ---: |',
        `| ${IAM_DATA_PACKAGE} | ${report.version} | ${report.actionCount} | ${report.serviceCount} |`,
        '',
      ].join('\n'),
    );
  }
}
