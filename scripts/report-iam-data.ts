import { join, resolve } from 'node:path';

import { IAM_DATA_PACKAGE } from './release/iam-data.js';
import {
  createIamDataReport,
  updateIamCatalogReadme,
  writeIamDataReport,
} from './release/iam-data-report.js';

try {
  const [operation, releaseVersion, ...extraArguments] = process.argv.slice(2);
  if (operation !== undefined && (
    operation !== '--update-readme' ||
    releaseVersion === undefined ||
    !/^[0-9]+\.[0-9]+\.[0-9]+$/.test(releaseVersion) ||
    extraArguments.length > 0
  )) {
    throw new Error('Usage: npm run release:report-iam-data [-- --update-readme X.Y.Z]');
  }

  const repositoryRoot = resolve(import.meta.dirname, '..');
  const report = createIamDataReport(repositoryRoot);
  if (releaseVersion !== undefined) {
    updateIamCatalogReadme(join(repositoryRoot, 'README.md'), releaseVersion, report);
  }
  writeIamDataReport(report, {
    ...(process.env.GITHUB_OUTPUT === undefined
      ? {}
      : { githubOutputPath: process.env.GITHUB_OUTPUT }),
    ...(process.env.GITHUB_STEP_SUMMARY === undefined
      ? {}
      : { githubSummaryPath: process.env.GITHUB_STEP_SUMMARY }),
  });
  console.log(
    `Using ${IAM_DATA_PACKAGE} ${report.version}: ` +
    `${report.actionCount} actions across ${report.serviceCount} services.`,
  );
} catch (error) {
  console.error(error instanceof Error ? error.message : String(error));
  process.exitCode = 1;
}
