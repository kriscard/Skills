> **Read this when:** the installed project uses RHF v8 beta/stable, requests a v8 migration, or exposes v8-only methods in its types.

# React Hook Form v8 gate

Inspect `package.json`, the lockfile, installed declarations, and the current official migration
guide. Generate v7-compatible code unless project evidence confirms the v8 API.

Check the exact prerelease against the migration guide. Its beta changes include:

- React Compiler support: in compiled nested consumers, subscribe with `useFormState`
  rather than relying on `useFormContext().formState` to refresh;
- flat field-array support;
- generated field-array identity changing from `id` to `key` and removal of `keyName`;
- callback `watch` removal in favor of `subscribe`;
- `Watch` prop changes and empty `valueAsDate` returning `null` instead of `Invalid Date`.

Prefer `replace` for whole arrays in both versions. The guide describes removing whole-array
`setValue` as planned, not shipped in the documented beta. Do not flag it as removed on that basis.

Do not infer v8 from the documentation site's presence of a method. Check installed
types for signatures and exercise the affected behavior against that build.

Source: [V7 to V8 migration](https://react-hook-form.com/migrate-v7-to-v8),
[API docs](https://react-hook-form.com/docs).
