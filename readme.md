# ods-to-xlsx

Simple tool to convert all your LibreOffice (.ods) files into Excel (.xlsx) format, while preservierung the folder structure.

## Prerequisites

* Install [Node.js](https://nodejs.org/en/download)
* Install [LibreOffice](https://www.libreoffice.org/download/download-libreoffice/)
* Add the location of LibreOffice's `soffice` executable to your user's `PATH` environment variable. (usually `C:\Program Files\LibreOffice\program` on Windows). You can verify that it is working by typing the command `soffice` in a command line. If you configured the path correctly, LibreOffice should open.

## Usage

* Place the `convert.mjs` of this repository in the root folder of your files
* Open a command line in this folder and execute `node convert.mjs`
* The tool will now scan through all subfolders of the working directory, and convert every LibreOffice `.ods` file to an Excel file with the same filename, but ending in `.xlsx`. Note that any existing files will be overwritten.