DiscogsCSV is intended to do the following:

1) Take as input a .csv file, the first column of which contains valid discogs release IDs  
2) Look these release IDs up on discogs API https://api.discogs.com/
3) Return as output a new .csv file, with discogs release data for various columns appended to the release IDs:

- release_id
- artist
- format
- qty
- format descriptions
- label
- catno
- country
- year
- genres
- styles
- barcode
- tracklist

I have included a button to download a randomised sample input file.

## Local development

Install Node.js 20 or later and Azure Functions Core Tools v4. On Windows, you
can install Core Tools from an elevated PowerShell terminal with:

```powershell
npm install -g azure-functions-core-tools@4 --unsafe-perm true
```

Close and reopen the terminal after installation so `func` is available on
`PATH`.

Start the Azure Functions API from the `api` directory in one terminal:

```powershell
cd api
npm install
npm start
```

Start the Vite frontend from the repository root in another terminal:

```powershell
npm run dev
```

The Vite `/api` proxy targets the local Azure Functions host at
`http://localhost:7071`. Set a valid `DISCOGS_TOKEN` in
`api/local.settings.json` before making release lookups; that local settings
file is ignored by Git and should not be committed.
