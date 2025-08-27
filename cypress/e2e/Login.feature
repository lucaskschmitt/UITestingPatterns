Feature: Autenticação
    Scenario Outline: Login de usuário
        Dado que eu estou na página inicial
        Quando eu faço Login com o usuário "<email>" e senha "<senha>"
        Então o nome do usuário deve aparecer na página de perfil
        Examples:
            | email               | senha                    |
            | cliente@ebac.art.br | GD*peToHNJ1#c$sgk08EaYJQ |