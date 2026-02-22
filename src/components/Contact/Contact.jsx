import { useDispatch } from 'react-redux';
import { deleteContact } from '../../redux/contactsSlice';
import { User, Phone } from 'lucide-react';
import css from './Contact.module.css';

const Contact = ({ data: { id, name, number } }) => {
  const dispatch = useDispatch();

  return (
    <div className={css.container}>
      <div className={css.info}>
        <p className={css.text}>
          <User size={18} className={css.icon} />
          {name}
        </p>
        <p className={css.text}>
          <Phone size={18} className={css.icon} />
          {number}
        </p>
      </div>
      <button className={css.btn} onClick={() => dispatch(deleteContact(id))}>
        Delete
      </button>
    </div>
  );
};

export default Contact;
