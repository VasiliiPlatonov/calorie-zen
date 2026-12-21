import './SubscribeForm.css';

export default function SubscribeForm() {
  function handleSubmit(event) {
    event.preventDefault();
    alert('Спасибо! Вы подписаны на обновления Calorie Zen 🧘‍♂️');
  }

  return (
    <div className="subscribe-container">
      <p className="subscribe-text">Заполните форму ниже, чтобы узнать о запуске Calorie Zen первыми.</p>
      <form className="subscribe-form" onSubmit={handleSubmit}>
        <input className="subscribe-input" type="email" aria-label="Электронная почта" placeholder="Введите электронную почту" required />
        <button className="subscribe-button" type="submit">Удивите меня</button>
      </form>
    </div>
  );
}
