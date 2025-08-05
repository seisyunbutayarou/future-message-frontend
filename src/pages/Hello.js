import styles from './Hello.module.css';

export default function Hello(props){
    const isAdult=props.age>=20;
    const handleClick = () => {
        alert('ボタンがクリックされました！')
    };

    return (
        <div>
            <h1 className={`${styles.text} ${styles.hightlight}`}>こんにちは！{props.name}さん！{props.age}歳のお誕生日おめでとうございます！</h1>
            <p className={`${styles.text} ${styles.hightlight}`}>{isAdult ? '大人ですね！':'子供ですね！'}</p>
            <button className={styles.myButton} onClick={handleClick}>クリックしてね！</button>
        </div>
    );
}