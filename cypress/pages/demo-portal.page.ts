const GOOGLE_OAUTH_REDIRECT_URL = 'https://demo.spikerz.com/social-connect/youtube?state=eyJ3b3Jrc3BhY2VJZCI6IjEiLCJpc0VtcGxveWVlUHJvdGVjdGlvbiI6ZmFsc2UsInBsYXRmb3JtIjoieW91dHViZSJ9&iss=https:%2F%2Faccounts.google.com&code=4%2F0AeoWuM99SOi6ncSg2LGOHZ93VteJr_AQne3Qj8K1BiQw7Bdrg3LnqIoVdXyjCLdPFLTdoQ&scope=https:%2F%2Fwww.googleapis.com%2Fauth%2Fyoutube.readonly&workspaceId=1&id=17841445325350983&username=ellesse&platform=instagram';

export class DemoPortalPage {
  open(path = '/'): void {
    cy.env(['USERNAME', 'PASSWORD']).then(({ USERNAME, PASSWORD }) => {
      cy.visit(path, {
        auth: {
          username: USERNAME,
          password: PASSWORD,
        },
      });
    });
  }

  addYoutubeAccount(): void {
    cy.get('.middle-content > .title')
      .should('contain', 'All assets')
      .click()
    cy.get('.dropdown-footer > .ng-star-inserted > span')
      .click()
    cy.get('.select-platform > :nth-child(4)')
      .click()
    cy.get('.google-and-youtube-login-container > :nth-child(1) > app-button > .ant-btn', { timeout: 45000 })
      .click()

    cy.env(['USERNAME', 'PASSWORD']).then(({ USERNAME, PASSWORD }) => {
      cy.visit(GOOGLE_OAUTH_REDIRECT_URL, {
        auth: {
          username: USERNAME,
          password: PASSWORD,
        },
      });
    });
  }
}

export const demoPortal = new DemoPortalPage();
