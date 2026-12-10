# Maker.js

This project has adopted the [Microsoft Open Source Code of Conduct](https://opensource.microsoft.com/codeofconduct/). For more information see the [Code of Conduct FAQ](https://opensource.microsoft.com/codeofconduct/faq/) or contact [opencode@microsoft.com](mailto:opencode@microsoft.com) with any additional questions or comments.

## Contributing
We would love to accept your contributions to Maker.js. Before you consider making any changes, please review the legal policy of Microsoft below.

### How to contribute
* Submit a CLA (below)
* Fork the repo.
* Check the Wiki for [how to build](https://github.com/Microsoft/Maker.js/wiki/Contributors-Build) and [how to debug](https://github.com/Microsoft/Maker.js/wiki/Contributors-Debug)
* Make sure you can build with no errors.
* WE NEED UNIT TESTS :-)
* Commit changes in your own repo.
* Make a pull request.

### Dependency management

This repository uses npm workspaces with a single `package-lock.json` at the repository root. Run `npm ci` from the root to install dependencies and `npm test` to build, test, and generate documentation.

For dependency updates, run `npm install <package>@<version> --workspace <workspace-name>` from the root and commit the affected package manifest and root lockfile together. Do not add lockfiles inside workspace directories. Dependabot manages npm updates from the root so its changes use the same lockfile as CI.

### Legal
You will need to complete a Contributor License Agreement (CLA). Briefly, this agreement testifies that you are granting us permission to use the submitted change according to the terms of the project's license, and that the work being submitted is under appropriate copyright.

Please submit a Contributor License Agreement (CLA) before submitting a pull request. You may visit https://cla.microsoft.com to sign digitally. Alternatively, download the agreement ([Microsoft Contribution License Agreement.docx](https://www.codeplex.com/Download?ProjectName=typescript&DownloadId=822190) or [Microsoft Contribution License Agreement.pdf](https://www.codeplex.com/Download?ProjectName=typescript&DownloadId=921298)), sign, scan, and email it back to <cla@microsoft.com>. Be sure to include your github user name along with the agreement. Once we have received the signed CLA, we'll review the request.
