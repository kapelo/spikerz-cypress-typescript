export class SocialConnectDetailsPage {
  expectUserDetails(username: string): void {
    cy.get('div.ant-card-body')
      .should('contain.text', 'Confirm details')
      .should('contain.text', username)
  }
}

export const socialConnectDetails = new SocialConnectDetailsPage();
