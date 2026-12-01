# File manager

App screens › Workflows. Page with live previews: https://xsenze-ui.vercel.app/docs/screens/file-manager.html

Files in a folder with a breadcrumb, who added them, dates and sizes, and a drop area to upload more.

```html
<div class="xz-container" style="padding-block: var(--xz-space-8)">
  <div class="xz-stack xz-gap-6">
    <div class="xz-page-header">
      <div><h1 class="xz-page-header__title">Files</h1></div><div class="xz-page-header__actions"><button class="xz-btn xz-btn--primary" type="button"><i data-xz-icon="upload" data-size="sm"></i>Upload</button></div>
    </div>
    <nav aria-label="Folder"><ol class="xz-breadcrumbs"><li><a href="#">All files</a></li><li><a href="#">Class 9</a></li><li><span aria-current="page">Science</span></li></ol></nav>
    <div class="xz-table-wrap"><table class="xz-table">
      <caption class="xz-sr-only">Files in Science</caption>
      <thead><tr><th scope="col">Name</th><th scope="col">Added by</th><th scope="col">Date</th><th scope="col" class="xz-table__num">Size</th></tr></thead>
      <tbody>
        <tr><td class="xz-table__primary"><span class="xz-row xz-row--nowrap"><i data-xz-icon="folder" data-size="sm"></i><a class="xz-link xz-link--quiet" href="#">Lab manuals</a></span></td><td>Arjun Kulkarni</td><td>12 Nov 2026</td><td class="xz-table__num">8 files</td></tr>
        <tr><td class="xz-table__primary"><span class="xz-row xz-row--nowrap"><i data-xz-icon="file-text" data-size="sm"></i>Chapter 4 notes.pdf</span></td><td>Arjun Kulkarni</td><td>28 Nov 2026</td><td class="xz-table__num">1.2 MB</td></tr>
        <tr><td class="xz-table__primary"><span class="xz-row xz-row--nowrap"><i data-xz-icon="image" data-size="sm"></i>Field trip photos.zip</span></td><td>Sana Qureshi</td><td>30 Nov 2026</td><td class="xz-table__num">48 MB</td></tr>
        <tr><td class="xz-table__primary"><span class="xz-row xz-row--nowrap"><i data-xz-icon="table-2" data-size="sm"></i>Marks, unit test 2.xlsx</span></td><td>Arjun Kulkarni</td><td>1 Dec 2026</td><td class="xz-table__num">64 KB</td></tr>
      </tbody>
    </table></div>
    <div class="xz-dropzone" data-xz-dropzone><label class="xz-dropzone__area"><input class="xz-sr-only" type="file" name="files" multiple><i data-xz-icon="cloud-upload" data-size="lg"></i><span class="xz-dropzone__title">Drop files here or choose them</span><span class="xz-dropzone__hint">PDF, images and spreadsheets up to 50 MB</span></label><ul class="xz-dropzone__list"></ul></div>
  </div>
</div>
```

**Built from** [table](https://xsenze-ui.vercel.app/docs/components/table.html), [file upload](https://xsenze-ui.vercel.app/docs/forms/upload.html), [breadcrumbs](https://xsenze-ui.vercel.app/docs/components/wayfinding.html).

From the [screen library](https://xsenze-ui.vercel.app/templates/screens/work.html). It needs the main files.
