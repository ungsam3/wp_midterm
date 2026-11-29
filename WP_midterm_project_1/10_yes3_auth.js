//   [0] 회장, 부회장, 동방장 관리자 계정: ADMIN_USERS
//   [1] 회원 목록 불러오기, 저장하기
//   [2] 미가입 회원 접근 제한: checkLogin()
//   [3] 회원가입: registerUser(event)
//   [4] 로그인: loginUser(event)
//   [5] 로그아웃: logoutUser()
//   [6] 네비게이션바 전환: renderNav()
// -------------------
// localStorage 저장 키
//   'users'      : 회원가입한 일반 회원 목록 -> [{ name, studentId, email, password, role } (관리자 3명은 저장하지 않고 아래 ADMIN_USERS에만 있음)
//   'username'   : 로그인한 회원 이름
//   'role'       : 로그인한 회원 권한       -> 'president'/'vice'/'dbmanager'/'member'
//   'isLoggedIn' : 로그인 상태             -> true/false


// [0] 관리자 계정
const ADMIN_USERS = [
  { name: '회장',   studentId: '0', email: '', password: 'ghlwkd0!',    role: 'president' },
  { name: '부회장', studentId: '1', email: '', password: 'qnghlwkd1!',  role: 'vice' },
  { name: '동방장', studentId: '2', email: '', password: 'ehdqkdwkd2!', role: 'dbmanager' }
];


// [1] 회원 목록 불러오기 / 저장하기
function getUsers() {
  return JSON.parse(localStorage.getItem('users')) || [];
}

function saveUsers(users) {
  localStorage.setItem('users', JSON.stringify(users));
}

// 관리자 계정과 일반 부원 계정 모두 모아
function getAllUsers() {
  return ADMIN_USERS.concat(getUsers());
}

// 지금 로그인한 회원의 권한 ('president' / 'vice' / 'dbmanager' / 'member', 로그아웃 상태는 null)
function getRole() {
  if (localStorage.getItem('isLoggedIn') !== 'true') {
    return null;
  }
  return localStorage.getItem('role') || 'member';
}


// [2] 미가입 회원 접근 제한
function checkLogin() {
  if (localStorage.getItem('isLoggedIn') !== 'true') {
    alert('엉뚱한 사람만 볼 수 있어요!');
    location.replace('10_yes3_index.html');
  }
}

function checkLoggedOut() {
  if (localStorage.getItem('isLoggedIn') === 'true') {
    alert('이미 로그인되어 있어요!');
    location.replace('10_yes3_index.html');
  }
}


// [3] 회원가입
// <form onsubmit="registerUser(event)"> 로 호출
function registerUser(event) {
  event.preventDefault(); // 폼 제출로 인한 새로고침 막기

  const name = document.getElementById('signup_name').value;
  const studentId = document.getElementById('signup_id').value;
  const email = document.getElementById('signup_email').value;
  const password = document.getElementById('signup_pw').value;

  const users = getUsers();

  for (const user of getAllUsers()) {
    if (user.studentId === studentId) {
      alert('당신은 이미 엉뚱해요!');
      return;
    }
  }

  const newUser = {
    name: name,
    studentId: studentId,
    email: email,
    password: password,
    role: 'member'
  };
  users.push(newUser);
  saveUsers(users);

  localStorage.setItem('username', name);
  localStorage.setItem('role', 'member');
  localStorage.setItem('isLoggedIn', 'true');

  alert('엉뚱한 사람 여기 추가요~!');
  location.href = '10_yes3_index.html';
}


// [4] 로그인
// <form onsubmit="loginUser(event)"> 로 호출
function loginUser(event) {
  event.preventDefault(); // 폼 제출로 인한 새로고침 막기

  const studentId = document.getElementById('signin_id').value;
  const password = document.getElementById('signin_pw').value;

  for (const user of getAllUsers()) {
    if (user.studentId === studentId && user.password === password) {
      localStorage.setItem('username', user.name);
      localStorage.setItem('role', user.role || 'member');
      localStorage.setItem('isLoggedIn', 'true');

      alert('엉뚱한 ' + user.name + ' 등장!');
      location.href = '10_yes3_index.html';
      return;
    }
  }
  alert('틀렸어요! 잘못 누른 걸까요?');
}


// [5] 로그아웃
function logoutUser() {
  localStorage.removeItem('username');
  localStorage.removeItem('role');
  localStorage.removeItem('isLoggedIn');
  location.href = '10_yes3_index.html';
}


// [6] 네비게이션바 전환
function renderNav() {
  if (localStorage.getItem('isLoggedIn') !== 'true') {
    return;
  }

  const navAuth = document.getElementById('nav_auth');
  if (!navAuth) {
    return;
  }

  navAuth.innerHTML =
    '<span class="nav_title" tabindex="0" id="nav_username"></span>' +
    '<ul class="nav_dropdown">' +
    '  <li><a href="#" onclick="logoutUser(); return false;">로그아웃</a></li>' +
    '</ul>';

  // 이름은 innerText로 넣어서 HTML로 해석되지 않게 함
  document.getElementById('nav_username').innerText =
    localStorage.getItem('username') + '님';
}