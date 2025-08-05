import {useState,useContext, useEffect} from 'react';
import styles from './Login.module.css'
import { Link } from 'react-router-dom';
import { UserContext } from '../contexts/usercontexts';
import { useNavigate } from 'react-router-dom';
import Signup from './Signup';

function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const {setUserId, setIsLoggedIn} = useContext(UserContext);
  const [errorMessage, setErrorMessage] = useState('');
  const navigate = useNavigate();

  const signup = () => {
    navigate('/signup', { replace: true }); // 履歴を残さず遷移
  };

  useEffect(() => {
    const storedUserId = localStorage.getItem('userId');
    const storedLoginStatus = localStorage.getItem('isLoggedIn');

    if (storedUserId && storedLoginStatus === 'true') {
      setUserId(storedUserId);
      setIsLoggedIn(true);
      navigate('./page', { replace: true }); // 自動ログインで遷移
    }
  }, []);

  const handleLogin = async (e) => {
    e.preventDefault();
    
    try {
      const response = await fetch('http://localhost:8080/login', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ email, password }),
      });

      
      if (!response.ok) {
         setErrorMessage(await response.text());
         return;
        }

      const userId = await response.json();
      setUserId(userId);         // グローバルに保存
      setIsLoggedIn(true);       // ログイン状態を更新
      
      // ローカルストレージに保存
      localStorage.setItem('userId', userId);
      localStorage.setItem('isLoggedIn', 'true');

      navigate('./page', { replace: true });         // 次の画面へ遷移
    } catch (error) {
      console.error('ログインエラー:', error);
    }


  };

  return (
    <div className={styles.container}>
      <div>

        <p className={styles.title1}>MESSAGE TO</p>
        <p className={styles.title2}>FUTURE ME</p>
        <p className={`${styles.error} ${errorMessage ? styles.visible : ''}`}>
          {errorMessage}
        </p>
        <form onSubmit={handleLogin}>
          <label>
          <input className={styles.email}
              type="email"
              placeholder="メールアドレス"
              maxLength={32}
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </label>
          <label>
            <input className={styles.password}
              type="password"
              placeholder="パスワード"
              maxLength={32}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </label>
          <button className={styles.button} type="submit">ログイン</button>
       </form>
       <button onClick={signup} className={styles.loginbutton}>新規登録</button>
      </div>
    </div>
  );


}

export default Login;
