import { useState } from 'react';
import Modal from './components/Modal';
import UncontrolledForm from './components/forms/UncontrolledForm';
import RHFForm from './components/forms/RHFForm';
import FormCard from './components/FormCard';
import { useFormsStore } from './store/useFormsStore';

type ModalType = 'uncontrolled' | 'rhf' | null;

const App = () => {
  const [openModal, setOpenModal] = useState<ModalType>(null);
  const [modalKey, setModalKey] = useState(0);

  const handleClose = () => {
    setOpenModal(null);
    setModalKey((k) => k + 1);
  };
  const { submissions } = useFormsStore();

  return (
    <main className="min-h-screen bg-linear-to-b from-zinc-950 to-zinc-900 text-zinc-100 p-6 md:p-12 antialiased">
      <h1 className="text-4xl md:text-5xl font-extrabold text-center mb-10 tracking-tight bg-clip-text text-transparent bg-linear-to-r from-zinc-100 via-zinc-200 to-zinc-400">
        Profile Forms
      </h1>

      <div className="flex justify-center items-center gap-4 mb-14">
        <button
          onClick={() => setOpenModal('uncontrolled')}
          className="bg-zinc-800 hover:bg-zinc-700 active:bg-zinc-700/80 text-zinc-200 px-6 py-3 rounded-xl font-semibold tracking-wide border border-zinc-700/50 hover:border-zinc-600 shadow-lg shadow-black/20 transition-all duration-200 active:scale-[0.98]"
        >
          Uncontrolled Form
        </button>
        <button
          onClick={() => setOpenModal('rhf')}
          className="bg-blue-600 hover:bg-blue-500 active:bg-blue-600 text-white px-6 py-3 rounded-xl font-semibold tracking-wide shadow-lg shadow-blue-600/20 border border-blue-500/30 transition-all duration-200 active:scale-[0.98]"
        >
          RHF Form
        </button>
      </div>

      {submissions.length > 0 && (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 max-w-5xl mx-auto animate-fade-in">
          {submissions.map((s) => (
            <FormCard key={s.id} submission={s} />
          ))}
        </div>
      )}

      <Modal isOpen={!!openModal} onClose={handleClose}>
        {openModal === 'uncontrolled' ? (
          <UncontrolledForm key={modalKey} onClose={handleClose} />
        ) : (
          <RHFForm key={modalKey} onClose={handleClose} />
        )}
      </Modal>
    </main>
  );
};

export default App;
