import { $ } from './main';
import { User } from './model/types';

$(function () {
  localStorage.setItem('loggedUser', '');
  $('#login-form').on('submit', async function (event: JQuery.SubmitEvent) {
    event.preventDefault();
    const USERNAME = String($('#usuario').val() ?? '').trim();
    const PASSWORD = String($('#senha').val() ?? '').trim();
    if (!USERNAME || !PASSWORD) {
      alert('Preencha os campos para iniciar sessão');
      return;
    }
    try {
      const response = await fetch('http://localhost:3000/users');
      if (!response.ok) {
        throw new Error(`Erro HTTPS ${response.status}`);
      }
      let users: User[] = [];
      const cru = await response.json();
      for (const user of cru) {
        users.push(User.fromJSON(user));
      }

      const foundUser = users.find(
        (user) =>
          user.getUsername().toLowerCase() === USERNAME.toLowerCase() &&
          user.getPassword() === PASSWORD,
      );
      if (!foundUser) {
        alert('Nome de usuário ou senha incorretos');
        return;
      }
      localStorage.setItem('loggedUser', foundUser.getUsername());
      window.location.href = './pages/home/index.html';
    } catch (error) {
      console.log('não foi possível acessar o banco de dados', error);
    }
  });
});
