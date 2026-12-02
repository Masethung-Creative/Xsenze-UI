# Comments

App screens › Workflows. Page with live previews: https://xsenze-ui.vercel.app/docs/screens/comments.html

A thread of comments with a reply indented, likes, and a box to add one that mentions people.

```html
<div class="xz-container" style="padding-block: var(--xz-space-8)">
  <div class="xz-stack xz-gap-6" style="margin-inline: auto; max-width: 44rem">
    <div class="xz-page-header">
      <div><h1 class="xz-page-header__title">Comments on: Term 1 results, Class 9B</h1></div>
    </div>
    <ul class="xz-stack xz-gap-4" style="list-style: none; margin: 0; padding: 0">
      <li class="xz-row xz-row--nowrap" style="align-items: start"><span class="xz-avatar xz-avatar--sm xz-avatar--round" aria-hidden="true">SQ</span><div class="xz-stack xz-gap-1"><div><strong>Sana Qureshi</strong> <span class="xz-small xz-text-muted">2 h ago</span></div><p style="margin: 0">Science marks for roll 14 show 104. Can the subject teacher check?</p><div class="xz-row"><button class="xz-btn xz-btn--link xz-btn--sm" type="button">Reply</button><button class="xz-btn xz-btn--link xz-btn--sm" type="button"><i data-xz-icon="thumbs-up" data-size="sm"></i>2</button></div></div></li>
      <li class="xz-row xz-row--nowrap" style="align-items: start; margin-inline-start: var(--xz-space-10)"><span class="xz-avatar xz-avatar--sm xz-avatar--round" aria-hidden="true">AK</span><div class="xz-stack xz-gap-1"><div><strong>Arjun Kulkarni</strong> <span class="xz-small xz-text-muted">1 h ago</span></div><p style="margin: 0">Typo on my side, it should be 64. Fixed now.</p><div class="xz-row"><button class="xz-btn xz-btn--link xz-btn--sm" type="button">Reply</button><button class="xz-btn xz-btn--link xz-btn--sm" type="button"><i data-xz-icon="thumbs-up" data-size="sm"></i>2</button></div></div></li>
      <li class="xz-row xz-row--nowrap" style="align-items: start"><span class="xz-avatar xz-avatar--sm xz-avatar--round" aria-hidden="true">MI</span><div class="xz-stack xz-gap-1"><div><strong>Meera Iyer</strong> <span class="xz-small xz-text-muted">40 min ago</span></div><p style="margin: 0">Thanks. Report cards for 9B are ready to send after the principal signs.</p><div class="xz-row"><button class="xz-btn xz-btn--link xz-btn--sm" type="button">Reply</button><button class="xz-btn xz-btn--link xz-btn--sm" type="button"><i data-xz-icon="thumbs-up" data-size="sm"></i>2</button></div></div></li>
    </ul>
    <form class="xz-row xz-row--nowrap" action="#" method="post" style="align-items: start">
      <span class="xz-avatar xz-avatar--sm xz-avatar--round xz-avatar--accent" aria-hidden="true">YO</span>
      <div class="xz-field" style="flex: 1"><label class="xz-sr-only" for="cm-new">Add a comment</label><textarea class="xz-textarea" id="cm-new" name="comment" rows="2" placeholder="Add a comment. Type @ to mention someone."></textarea></div>
      <button class="xz-btn xz-btn--primary" type="submit">Post</button>
    </form>
  </div>
</div>
```

**Built from** [avatars](https://xsenze-ui.vercel.app/docs/components/avatars.html), [text area](https://xsenze-ui.vercel.app/docs/forms/inputs.html).

From the [screen library](https://xsenze-ui.vercel.app/templates/screens/work.html). It needs the main files.
