import { configureTestEnvironment } from './ember-bootstrap/helpers/test-environment';

// Embroider resolves components statically at build time (`staticInvokables`).
// tests/index.html imports this module in a script of its own before the
// tests, so it runs before the tests are defined.
configureTestEnvironment({ staticComponents: true });
