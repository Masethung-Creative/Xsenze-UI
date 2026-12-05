# Import mapper

Components › Work. Needs xsenze-work.min.css and xsenze-work.min.js as well as the main files. Page with live previews: https://xsenze-ui.vercel.app/docs/components/import-mapper.html

Bring rows in from a spreadsheet in three steps. Drop a CSV file and it is read in the browser. Each column is matched to a field by its name, and you can change any match or leave a column out. Then you see the first rows as they will come in, and every row with a problem: a required value missing, an email, date or phone number that does not read. Rows with problems are skipped and can be downloaded to fix. Dates as people write them in India (14/03/2026, 14 Mar 2026) and amounts with lakh commas read correctly.

```html
<form class="xz-import" data-xz-import data-xz-import-noun="lead" style="width: 100%; max-width: 44rem" aria-label="Import leads">
  <div class="xz-import__start">
    <div class="xz-dropzone xz-import__drop">
      <input class="xz-sr-only" id="import-file" type="file" accept=".csv,text/csv">
      <label class="xz-dropzone__area" for="import-file">
        <i data-xz-icon="cloud-upload" data-size="lg"></i>
        <span class="xz-dropzone__title">Drop a CSV file here or <u>browse</u></span>
        <span class="xz-dropzone__hint">Save the sheet as CSV first. Up to 20 MB.</span>
      </label>
    </div>
    <div class="xz-stack xz-gap-2">
      <span class="xz-small xz-text-muted">Columns this file can have</span>
      <ul class="xz-import__fields">
        <li data-key="name" data-required data-match="customer,contact,full name">Name</li>
        <li data-key="phone" data-required data-type="phone" data-match="mobile,contact number,whatsapp">Phone</li>
        <li data-key="email" data-type="email" data-match="e-mail,mail id">Email</li>
        <li data-key="city" data-match="town,location">City</li>
        <li data-key="size" data-type="number" data-match="system,kw,capacity">System size (kW)</li>
        <li data-key="visit" data-type="date" data-match="site visit,visit date">Site visit</li>
      </ul>
    </div>
    <div class="xz-row"><button class="xz-btn xz-btn--sm" type="button" data-xz-import-sample="#import-sample" data-name="trade-fair-leads.csv">Try a sample file</button><a class="xz-link xz-small" href="#">Download a blank sheet</a></div>
  </div>
</form>
<script type="text/csv" id="import-sample">
  Contact name,Mobile,E-mail,Town,System (kW),Site visit date,Source
  Farhan Qureshi,98201 44312,farhan.q@example.in,Pune,5,14/12/2026,Stall
  Lalitha Raman,+91 94440 12873,lalitha.raman@example.in,Chennai,3.5,15 Dec 2026,Stall
  Gurpreet Sandhu,0 98140 22671,gurpreet@example,Ludhiana,10,16/12/2026,Talk
  "Mendonca, Agnes",9822033415,agnes.m@example.in,Panaji,4,2026-12-18,Stall
  Hiten Shah,98250 1123,hiten.shah@example.in,Surat,7.5,19/12/2026,Stall
  ,97310 88420,,Mysuru,3,20/12/2026,Form
  Ruchika Bansal,98110 55091,ruchika.b@example.in,Jaipur,6,31/02/2026,Talk
  Arvind Pillai,94470 66218,arvind.p@example.in,Kochi,5,21/12/2026,Stall
</script>
```

| Class or attribute | What it does |
| --- | --- |
| `form.xz-import` + `data-xz-import` | The mapper. `data-xz-import-noun="lead"` words the counts ("482 leads"). |
| `.xz-import__drop` with an `input type="file"` | Where the file goes in: the dropzone's look, with drag and drop. Any `.xz-import__start` around it is the first step and hides after. |
| `ul.xz-import__fields > li[data-key]` | The fields. `data-required`; `data-type`: `text`, `email`, `number`, `date` or `phone`; `data-match`: other names the column may have, comma separated. |
| `data-xz-import-sample="#id"` | On a button: loads the CSV text inside that element, so people can try it. |
| `form.xzImport` | `load(text, name)` reads CSV text; `rows()` gives what would come in; `reset()`. |
| `xz:import` | Fires with `rows` (objects by field key: numbers as numbers, dates as YYYY-MM-DD, phones as 10 digits), `skipped`, `mapping` and `file`. Cancel it to stay on the check step, for example when your server says no. |

- **Accessibility:** the steps are a list with the current one marked. Each match is a labelled select. Moving between steps puts focus on the step's heading, and counts and problems are said aloud.
- Without the script it is a file field and a list of the columns the file needs, so the form still posts to your server.
- The file never leaves the browser until you send the rows. Check them again on your server.
