import { useContext } from 'react';
import { MyContext } from '../context/MyContext';
import { useTranslation } from 'react-i18next';

export default function Child() {
  const { products } = useContext(MyContext);
  const { t } = useTranslation();

  return (
    <div className="bg-gray-100 border border-gray-200 rounded-2xl p-6">
      <h2 className="text-2xl font-bold text-[#1e293b] mb-4">
        {t('child_component')}
      </h2>
      <p className="text-gray-700">
        Jami mahsulotlar: {products?.length || 0} ta
      </p>
    </div>
  );
}
\-0p