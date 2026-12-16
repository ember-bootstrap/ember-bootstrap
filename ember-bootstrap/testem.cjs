'use strict';

// Run in another browser than Chrome by setting BROWSER, e.g. BROWSER=Firefox.
const browser = process.env.BROWSER || 'Chrome';

if (typeof module !== 'undefined') {
  module.exports = {
    test_page: 'tests/index.html?hidepassed',
    cwd: 'dist-tests',
    disable_watching: true,
    launch_in_ci: [browser],
    launch_in_dev: [browser],
    browser_start_timeout: 120,
    browser_args: {
      Chrome: {
        ci: [
          // --no-sandbox is needed when running Chrome inside a container
          process.env.CI ? '--no-sandbox' : null,
          '--headless=new',
          '--disable-dev-shm-usage',
          '--disable-software-rasterizer',
          '--mute-audio',
          '--remote-debugging-port=0',
          '--window-size=1440,900',
        ].filter(Boolean),
      },
      Firefox: {
        ci: ['--headless', '--window-size=1440,900'],
      },
    },
  };
}
