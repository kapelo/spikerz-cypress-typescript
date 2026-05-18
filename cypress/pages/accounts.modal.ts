export class AccountsModal {
  private activeDialog(): Cypress.Chainable<JQuery<HTMLElement>> {
    return cy
      .contains('Choose accounts to connect', { timeout: 120_000 })
      .should('be.visible')
      .closest('nz-modal-container');
  }

  private selectFirstAccount(): void {
    this.activeDialog().find('label.ant-checkbox-wrapper.account-details-label').first().should('be.visible').click({ force: true });
  }

  private submitSelection(): void {
    this.activeDialog()
      .find('div.ant-modal-footer > div > app-button:nth-child(2) > button > span.button-text.text-m-bold')
      .should('be.visible')
      .click({ force: true });
  }

  finalizeAccountChoice(): void {
    this.selectFirstAccount();
    this.submitSelection();
  }
}

export const accountPicker = new AccountsModal();
