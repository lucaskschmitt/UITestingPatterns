/// <reference types="cypress" />

import {Dado, Quando, Então} from '@badeball/cypress-cucumber-preprocessor'
const { profilePage } = require("../support/pages/profile.page");

Dado('que estou na página inicial', () => {
  cy.setCookie('ebacStoreVersion', 'v2', {domain: 'lojaebac.ebaconline.art.br'})
  cy.visit('/')
})

  Quando('eu faço Login com o usuário {string} e senha {string}', (email, senha) => {
    cy.login(email, senha)
    })

  Então('o nome do usuário deve aparecer na página de perfil', () => {
    profilePage.customerName().should('contain', 'EBAC Cliente')
  })

