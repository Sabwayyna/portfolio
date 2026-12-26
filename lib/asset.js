/** Path to a file in /public that also works when the site sits in a subfolder. */
export const asset = (path) =>
  `${process.env.NEXT_PUBLIC_BASE_PATH || ""}/${path.replace(/^\//, "")}`;
