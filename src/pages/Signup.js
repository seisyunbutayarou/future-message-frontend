import styles from './Signup.module.css';
import { useState, useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import { UserContext } from '../contexts/usercontexts';

function Signup() {
  const [email, setEmail] = useState('');
  const [password1, setPassword1] = useState('');
  const [password2, setPassword2] = useState('');
  const [errorMessage, setErrorMessage] = useState('');
  const { setUserId, setIsLoggedIn } = useContext(UserContext);
  const navigate = useNavigate();

  const login = () => {
    navigate('/new', { replace: true }); // 履歴を残さず遷移
  };

  const handleSignup = async (e) => {
    e.preventDefault();

    const message = {
      email: email,
      password: password1,
    };

    try {
      const response = await fetch('http://localhost:8080/signup', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(message),
      });

      if (!response.ok) {
          const errorText = await response.text();
          setErrorMessage(errorText);
          return;
      }

      if (!PasswordCheck()) {
        return;
      }

      const userId = await response.json(); // ← ここを text() から json() に変更
      localStorage.setItem('userId', userId);
      localStorage.setItem('isLoggedIn', 'true');
      setUserId(userId);
      setIsLoggedIn(true);

      navigate('/new/page', { replace: true });
    } catch (error) {
      console.error('送信エラー:', error);
      setErrorMessage('通信エラーが発生しました');
    }
  };

  function PasswordCheck() {
    if (password1 !== password2) {
      setErrorMessage('パスワードが一致しません');
      setPassword2('');
      return false;
    }
    return true;
  }

  return (
    <div className={styles.container}>
      <div>
        <p className={styles.title1}>MESSAGE TO</p>
        <p className={styles.title2} >FUTURE ME</p>
        <p className={`${styles.error} ${errorMessage ? styles.visible : ''}`}>
          {errorMessage}
        </p>
        <form className={styles.form} onSubmit={handleSignup}>
          <input
            className={styles.email}
            type="email"
            placeholder="メールアドレス"
            maxLength={32}
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
          <input
            className={styles.password}
            type="password"
            placeholder="パスワード"
            maxLength={32}
            value={password1}
            onChange={(e) => setPassword1(e.target.value)}
            required
          />
          <input
            className={styles.password}
            type="password"
            placeholder="パスワード確認"
            maxLength={32}
            value={password2}
            onChange={(e) => setPassword2(e.target.value)}
            required
          />
          <button className={styles.button} type="submit">新規登録</button>
        </form>
        <button onClick={login} className={styles.loginbutton}>ログイン</button>
      </div>
    </div>
  );
}

export default Signup;
