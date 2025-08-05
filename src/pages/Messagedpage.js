import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import styles from './Messaged.module.css';

function Messagedpage() {
  const [message, setMessage] = useState([]);
  const navigate = useNavigate();

  const goToNewPage = () => {
    navigate('/new/page', { replace: true });
  };

  useEffect(() => {
    const userId = localStorage.getItem('userId');
    fetch(`http://localhost:8080/messages/page?userId=${userId}`)
      .then((res) => res.json())
      .then((data) => setMessage(data))
      .catch((err) => console.error("取得エラー:", err));
  }, []);

  return (
    <div className={styles.pageWrapper}>
      <header className={styles.header}>
        <button className={styles.button} onClick={goToNewPage}>
          メッセージを送る
        </button>
      </header>

      <main className={styles.messageContainer}>
        {message.map((msg) => (
          <details key={msg.id} className={styles.messagecard}>
            <summary>
              <div className={styles.scroll}>
                <small className={styles.small}>{msg.data}</small>
                <h1 className={styles.title}>{msg.title}</h1>
                <p className={styles.message}>{msg.message}</p>
              </div>
            </summary>
          </details>
        ))}
      </main>
    </div>
  );
}

export default Messagedpage;
