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

Start the Azure Functions API from the `api` directory in one terminal:

```powershell
cd api
npm start
```

Start the Vite frontend from the repository root in another terminal:

```powershell
npm run dev
```

The Vite `/api` proxy targets the local Azure Functions host at `http://localhost:7071`. Configure a valid `DISCOGS_TOKEN` for the Functions host before making release lookups.
