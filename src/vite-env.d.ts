/// <reference types="vite/client" />

// react-scroll targets sections via a `name` attribute, which isn't part
// of the standard HTML attribute types.
import "react";
declare module "react" {
  interface HTMLAttributes<T> {
    name?: string;
  }
}
