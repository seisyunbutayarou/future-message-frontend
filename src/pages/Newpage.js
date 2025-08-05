import {useState} from 'react';
import { useContext } from 'react';
import { UserContext } from '../contexts/usercontexts';
import styles from './Newpage.module.css'
import {useNavigate } from 'react-router-dom';

function Newpage(){
    
    const oneYearLater = new Date();
    oneYearLater.setFullYear(oneYearLater.getFullYear() );
    const defaultDate = oneYearLater.toISOString().split("T")[0];

    const {userId, setUserId, setIsLoggedIn} = useContext(UserContext);
    const [title,setTitle]=useState("");
    const [message,setMessage]=useState("");
    const [data,setData]=useState(defaultDate);
    const navigate = useNavigate();

    const goToMessagesPage = () => {
      navigate('/messages/page', { replace: true }); // 履歴を残さず遷移
    };


    const handleLogout = () => {
      localStorage.removeItem('userId');
      localStorage.removeItem('isLoggedIn');
      setUserId(null);
      setIsLoggedIn(false);
      navigate('/', { replace: true });
    };

    const handleMessage = async(e) =>{
      e.preventDefault();

      const messages = {
        userid:userId,
        title:title,
        message:message,
        data:data
      }
      try{
        const response = await fetch('http://localhost:8080/new/page', {
          method: 'POST',
          headers: {
           'Content-Type': 'application/json'
          },
          body: JSON.stringify(messages)
        });
        
        setData("");
        setMessage("");
        setTitle("");

        navigate('/new/page', { replace: true });
      }catch (error){
          console.error('送信エラー:',error);
      }
    }

    return(
        <div>
          <div className={styles.buttongroup}>
            <button className={styles.viewbutton} onClick={goToMessagesPage}>メッセージを見る</button>
            <button className={styles.logoutbutton} onClick={handleLogout}>ログアウト</button>
          </div>
          <div className={styles.formcontainer}>
            <form className={styles.messagesform} onSubmit={handleMessage}>
              <input 
              type="text" 
              placeholder="タイトル（任意）" 
              maxLength={100}
              value={title} 
              onChange={(e) => setTitle(e.target.value)} 
              />
              <textarea className={styles.textarea}
              placeholder="メッセージ本文" 
              maxLength={500}
              value={message} 
              onChange={(e) => setMessage(e.target.value)}
              required
              />
              <input 
              type="date" 
              value={data} 
            
              onChange={(e) => setData(e.target.value)} 
              min={new Date(Date.now() + 86400000).toISOString().split("T")[0]} 
              required/>
              <button className={styles.submit} type="submit">メッセージを送る</button>
            </form>
          </div>

        </div>
    );
}
export default Newpage;