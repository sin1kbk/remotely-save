// node-diff3 >=3.2 only exposes its type declarations through the package
// "exports" map, which tsconfig's moduleResolution "node" cannot see.
// Re-point the bare specifier to the shipped declaration file.
declare module "node-diff3" {
  export * from "node-diff3/src/diff3";
}
