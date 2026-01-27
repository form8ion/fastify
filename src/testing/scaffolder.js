import {scaffold as scaffoldCucumber} from '@form8ion/cucumber-scaffolder';

export default function scaffoldTesting({projectRoot, tests: {integration}}) {
  if (!integration) {
    return {};
  }

  return scaffoldCucumber({projectRoot});
}
