/**
 * Describes the app that runs the shared tests. Every test app sets this in its
 * test-helper, before it loads the tests, through `configureTestEnvironment()`.
 */
export interface TestEnvironment {
  /**
   * The app resolves components statically at build time (Embroider's
   * `staticComponents`). Components from the app tree that are not used in any
   * template are not available at runtime then.
   */
  staticComponents: boolean;
}

const testEnvironment: TestEnvironment = {
  staticComponents: false,
};

export function configureTestEnvironment(config: Partial<TestEnvironment>) {
  Object.assign(testEnvironment, config);
}

export default testEnvironment;
