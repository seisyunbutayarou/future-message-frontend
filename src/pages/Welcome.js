import { Link } from 'react-router-dom';
import styles from './Welcome.module.css'; // CSSは別ファイルで管理

export default function Welcome() {
  return (
    <body className={styles.body}>
     <div>
        <p className={styles.title1}>MESSAGE TO</p>
        <p className={styles.title2}>FUTURE ME</p>
        <p className={styles.catchphrase}>未来の自分へ、今の想いを届けよう</p>
        <div className={styles.buttongroup}>
          <Link to="/new"><button>メッセージを書く</button></Link>
          <Link to="/messages"><button>過去のメッセージを見る</button></Link>
          <Link to="/signup"><button>新規登録</button></Link>
        </div>
     </div>
    </body>
  );
}
