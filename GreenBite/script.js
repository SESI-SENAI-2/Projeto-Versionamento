document.getElementById('formInscricao').addEventListener('submit', function(e) {
      e.preventDefault();
      
      var email = document.getElementById('campoEmail').value;
      alert('Email "' + email + '" inscrito com sucesso');
      
      document.getElementById('campoEmail').value = '';
    });