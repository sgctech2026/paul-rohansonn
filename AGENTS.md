<!-- LOVABLE:BEGIN -->
> [!IMPORTANT]
> This project is connected to [Lovable](https://lovable.dev). Avoid rewriting
> published git history — force pushing, or rebasing/amending/squashing commits
> that are already pushed — as it rewrites history on Lovable's side and the
> user will likely lose their project history.
>
> Commits you push to the connected branch sync back to Lovable and show up in
> the editor, so keep the branch in a working state.
<!-- LOVABLE:END -->

- Keep home hero slide imagery, copy, and destinations together in `src/content/home.ts`; one data source prevents copy and collection links drifting apart.
- Derive the collection navigation preview from the ordered COLLECTIONS data in `src/content/collection-menu.ts`; one display order and one image mapping prevent navigation from drifting from collection pages.
- Main nav items and every hover-panel's copy/links live in `src/content/nav.ts`; one source keeps panel links matching their nav destinations.
