import {
  accountPicker,
  demoPortal,
  socialConnectDetails,
} from '../pages/pages.js';


describe('Add YouTube account to Spikerz', () => {
  it('confirm user can add a YouTube account', () => {
    demoPortal.open('/');
    demoPortal.addYoutubeAccount();
    accountPicker.finalizeAccountChoice();

    socialConnectDetails.expectUserDetails('Ellesse Official');
  });
});
