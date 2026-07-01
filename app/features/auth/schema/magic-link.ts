import * as v from "valibot";

const schema = v.object({
  email: v.pipe(
    v.string("please enter your email"),
    v.email("invalid email address"),
    v.trim(),
  ),
});

type Schema = typeof schema;

export { schema as magicLinkSchema, type Schema as MagicLinkSchema };
