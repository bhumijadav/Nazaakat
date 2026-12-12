import { useShop } from '../../context/ShopContext';

export function Toast() {
  const { toastMessage, toastVisible } = useShop();

  return (
    <div className={`toast${toastVisible ? ' show' : ''}`} id="toast">
      {toastMessage}
    </div>
  );
}
