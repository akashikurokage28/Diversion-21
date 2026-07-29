const nav = document.getElementById('siteNav');
  window.addEventListener('scroll', () => {
    nav.classList.toggle('nav--solid', window.scrollY > 60);
  });

  function askAbout(roomName){
    document.getElementById('message').value = "Hi, I'd like to ask about the " + roomName + "...";
    document.getElementById('book').scrollIntoView({behavior:'smooth'});
    document.getElementById('name').focus();
  }

  document.getElementById('inquiryForm').addEventListener('submit', function(e){
    e.preventDefault();
    this.style.display = 'none';
    document.getElementById('confirmPanel').classList.add('show');
  });

  function resetForm(){
    document.getElementById('confirmPanel').classList.remove('show');
    document.getElementById('inquiryForm').style.display = 'block';
    document.getElementById('inquiryForm').reset();
  }