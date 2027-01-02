/**
 * Config of `@embroider/macros` for ember-bootstrap. It is set by the app
 * through `setConfig`. If it is not set, Bootstrap 5 is used.
 */
export interface EmberBootstrapMacrosConfig {
    isBS4?: boolean;
    version: string;
}
