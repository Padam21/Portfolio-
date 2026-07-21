# How I work on this site

My everyday loop: **make changes on my laptop → preview them locally → publish only when I `git push`.**
Nothing I do reaches the public site until I push.

Live site: https://portfolio-delta-vert-14.vercel.app

---

## 1. Start working (preview mode)

Open a terminal in this folder and run:

```bash
npm run dev
```

Then open **:3000http://localhost** in the browser. This is a private preview that only I can see.
Leave this running while I work. When I'm done for the day, press **Ctrl + C** in the terminal to stop it.

## 2. Make changes and see them instantly

Edit any file and **save**. The browser at localhost:3000 updates by itself within a second — no restart needed.

Common things to edit:
- **My text** (name, links, projects, bio): files in `lib/content/`
- **Colors / fonts / sizes**: `styles/tokens.css`
- **A section's layout**: the matching file in `sections/`

Nothing here is public yet. I can experiment freely.

## 3. Save my progress on the laptop (not live)

When I'm happy with a chunk of work:

```bash
git add -A
git commit -m "short note about what I changed"
```

This saves a checkpoint **on my laptop only**. The public site still shows the old version. I can commit as many times as I want.

## 4. Publish (this is the ONLY step that goes live)

When I'm ready for the world to see it:

```bash
git push
```

That's it. Vercel notices the push and rebuilds automatically; the live site updates in about a minute.

---

## The whole loop at a glance

```
npm run dev            → preview at localhost:3000 (private)
edit + save            → browser refreshes itself
git add -A
git commit -m "..."    → checkpoint on my laptop, STILL not live
git push               → 🚀 publishes to the live site (~1 min)
```

## Handy commands

| I want to… | Command |
|---|---|
| Start the local preview | `npm run dev` |
| Stop the local preview | `Ctrl + C` in that terminal |
| See what I've changed | `git status` |
| Save a checkpoint | `git add -A` then `git commit -m "..."` |
| Publish to the live site | `git push` |
| See my checkpoints | `git log --oneline` |

## If something goes wrong (roll back)

Every `git commit` is a saved version I can return to. Nothing is ever lost.

**See my saved versions:**

```bash
git log --oneline
```

**Undo a bad update that's already live (the safe way):**

```bash
git revert <the-bad-commit-id>
git push
```

This creates a new commit that undoes the bad one — history stays intact, and the live site goes back to how it was in about a minute.

**Instant rollback without touching git:** open the Vercel dashboard → my project → **Deployments** → find the last good deployment → **⋯ → Instant Rollback**. The live site switches back immediately; I can fix things locally at my own pace afterwards.

**Named safety points:** important versions are tagged (see them with `git tag`). For example `v1.0-live` is the site as it was before the case-studies update. To look at old code from a tag: `git checkout v1.0-live` (and `git checkout main` to come back to the present).

## Notes

- `.env.local` holds my private keys (like the contact-form email key). It's ignored by Git on purpose — it never gets uploaded. Editing it requires restarting `npm run dev` to take effect.
- If `localhost:3000` looks broken after an edit, check the terminal running `npm run dev` for a red error message — it usually points to the exact file and line.
- **Never run `npm run build` while `npm run dev` is running** — they share the `.next` folder and the build corrupts the dev server (page can go completely black). If it happens: stop the dev server (Ctrl+C), delete the `.next` folder, and run `npm run dev` again.
