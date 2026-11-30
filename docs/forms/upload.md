# File upload

Forms › Files. Page with live previews: https://xsenze-ui.vercel.app/docs/forms/upload.html

People can drag files in or browse for them. Files that are the wrong type or too large are listed with the reason and are not sent. The real file input always matches the list.

## Every way to add a file

```html
<div class="xz-field">
  <span class="xz-label" id="dz-label">ID proof</span>
  <div class="xz-dropzone" data-xz-dropzone data-xz-max-size="5" data-xz-max-files="3">
    <input class="xz-sr-only" id="dz-file" name="documents[]" type="file" multiple accept=".pdf,image/jpeg,image/png" aria-labelledby="dz-label">
    <label class="xz-dropzone__area" for="dz-file">
      <i data-xz-icon="cloud-upload" data-size="lg"></i>
      <span class="xz-dropzone__title">Drag files here or <u>browse</u></span>
      <span class="xz-dropzone__hint">PDF, JPG or PNG. Up to 3 files, 5 MB each.</span>
    </label>
    <ul class="xz-dropzone__list"></ul>
  </div>
</div>
```

| Attribute | What it does |
| --- | --- |
| `accept` on the input | Allowed types, such as `.pdf,image/*`. Also checked for dropped files. |
| `multiple` on the input | Allows more than one file. Without it, a new file replaces the old one. |
| `data-xz-max-size` | Largest allowed file in MB. |
| `data-xz-max-files` | Most files allowed. |
| `xz:files` event | Fires with `event.detail.files` and `event.detail.rejected`. |

Check the type and size again on the server. Browser checks help people, but they can be bypassed.

## File card

One file with its type, size and actions, wherever a file is shown: an attachment on a message, a document on a profile, a file being sent. `is-uploading` adds a progress line, `is-error` marks a file that could not be sent, and a picture can show as a thumbnail. Make the card a link to open or download the file.

```html
<ul class="xz-files" aria-label="Documents">
  <li><a class="xz-file" href="#upload--file-card"><span class="xz-file__icon"><i data-xz-icon="file-text" data-size="sm"></i></span><span class="xz-file__body"><span class="xz-file__name">Fee receipt, November.pdf</span><span class="xz-file__meta">PDF · 240 KB</span></span></a></li>
  <li><div class="xz-file"><img class="xz-file__thumb" src="media/cover-campus.svg" alt=""><span class="xz-file__body"><span class="xz-file__name">Campus photo.jpg</span><span class="xz-file__meta">JPG · 1.8 MB</span></span><span class="xz-file__actions"><button class="xz-btn xz-btn--ghost xz-btn--icon xz-btn--sm" type="button" aria-label="Remove Campus photo.jpg" data-xz-tooltip="Remove"><i data-xz-icon="x" data-size="sm"></i></button></span></div></li>
  <li><div class="xz-file is-uploading"><span class="xz-file__icon"><i data-xz-icon="file" data-size="sm"></i></span><span class="xz-file__body"><span class="xz-file__name">Aadhaar card.pdf</span><span class="xz-file__meta">Sending, 64%</span></span><progress class="xz-file__progress" max="100" value="64" aria-label="Aadhaar card.pdf sent">64%</progress></div></li>
  <li><div class="xz-file is-error"><span class="xz-file__icon"><i data-xz-icon="circle-alert" data-size="sm"></i></span><span class="xz-file__body"><span class="xz-file__name">Marksheet.heic</span><span class="xz-file__meta">This type is not allowed</span></span></div></li>
</ul>
```

| Class | What it does |
| --- | --- |
| `xz-file` | One file: `__icon` or `img.__thumb`, `__body` with `__name` and `__meta`, then `__actions`. Works on `a` to open the file. |
| `is-uploading` + `progress.xz-file__progress` | A thin progress line along the bottom while the file is sent. |
| `is-error` | A file that could not be sent; say why in `__meta`. |
| `xz-files` | A row of file cards that wraps. |
