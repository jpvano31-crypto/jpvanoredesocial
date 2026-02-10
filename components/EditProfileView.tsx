
import React, { useState, useRef } from 'react';
import { User } from '../types';
import { Camera, X, Briefcase, UserCircle, Loader2 } from 'lucide-react';

interface EditProfileViewProps {
  user: User;
  onSave: (user: User) => void;
  onCancel: () => void;
}

const EditProfileView: React.FC<EditProfileViewProps> = ({ user, onSave, onCancel }) => {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [isSaving, setIsSaving] = useState(false);
  const [formData, setFormData] = useState({
    displayName: user.displayName || '',
    bio: user.bio || '',
    avatar: user.avatar || '',
    isProfessional: !!user.isProfessional
  });

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      // Limite de 2MB para evitar QuotaExceededError no localStorage
      if (file.size > 2 * 1024 * 1024) {
        alert("A foto é muito grande! Escolha uma imagem menor que 2MB.");
        return;
      }
      
      const reader = new FileReader();
      reader.onloadend = () => {
        setFormData(prev => ({ ...prev, avatar: reader.result as string }));
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSave = () => {
    setIsSaving(true);
    // Pequeno delay para garantir feedback visual do botão
    setTimeout(() => {
      onSave({
        ...user,
        displayName: formData.displayName,
        bio: formData.bio,
        avatar: formData.avatar,
        isProfessional: formData.isProfessional
      });
      setIsSaving(false);
    }, 500);
  };

  const toggleProfessional = () => {
    setFormData(prev => ({ ...prev, isProfessional: !prev.isProfessional }));
  };

  return (
    <div className="flex flex-col h-full bg-white animate-in fade-in duration-300">
      <header className="flex items-center justify-between px-4 py-4 border-b border-gray-100">
        <button onClick={onCancel} className="text-black p-2"><X className="w-5 h-5" /></button>
        <h2 className="text-xs font-black uppercase tracking-widest">Editar Perfil</h2>
        <button 
          onClick={handleSave} 
          disabled={isSaving}
          className="text-black font-black text-xs uppercase tracking-widest p-2 flex items-center"
        >
          {isSaving ? <Loader2 className="w-4 h-4 animate-spin" /> : 'Salvar'}
        </button>
      </header>

      <div className="p-8 flex flex-col items-center space-y-8 overflow-y-auto no-scrollbar">
        <input 
          type="file" 
          ref={fileInputRef} 
          onChange={handleFileChange} 
          accept="image/*" 
          className="hidden" 
        />

        <div 
          className="relative group cursor-pointer" 
          onClick={() => fileInputRef.current?.click()}
        >
          <div className="p-1 rounded-full border-2 border-black">
            <img src={formData.avatar || 'https://via.placeholder.com/150'} className="w-24 h-24 rounded-full object-cover bg-gray-50" />
          </div>
          <div className="absolute inset-0 bg-black/40 rounded-full flex items-center justify-center text-white opacity-0 group-hover:opacity-100 transition-opacity">
            <Camera className="w-6 h-6" />
          </div>
          <p className="text-center mt-4 text-black text-[10px] font-black uppercase tracking-widest">Alterar foto</p>
        </div>

        <div className="w-full space-y-8">
          <div className="space-y-2">
            <label className="text-[9px] text-gray-300 font-black uppercase tracking-[0.2em] ml-1">Nome de Exibição</label>
            <input 
              type="text" 
              value={formData.displayName} 
              onChange={(e) => setFormData({...formData, displayName: e.target.value})}
              className="w-full border-b border-gray-100 py-3 focus:border-black outline-none transition-all text-xs font-bold uppercase tracking-wider bg-transparent"
              placeholder="SEU NOME"
            />
          </div>
          
          <div className="space-y-2">
            <label className="text-[9px] text-gray-300 font-black uppercase tracking-[0.2em] ml-1">Biografia</label>
            <textarea 
              value={formData.bio} 
              onChange={(e) => setFormData({...formData, bio: e.target.value})}
              className="w-full border-b border-gray-100 py-3 focus:border-black outline-none transition-all h-24 resize-none text-xs font-bold uppercase tracking-wider leading-relaxed bg-transparent"
              placeholder="CONTE UM POUCO SOBRE VOCÊ..."
            />
          </div>

          <div className="space-y-2">
            <label className="text-[9px] text-gray-300 font-black uppercase tracking-[0.2em] ml-1">Imagem em Base64 / URL</label>
            <input 
              type="text" 
              readOnly
              value={formData.avatar.startsWith('data:') ? 'IMAGEM DA GALERIA CARREGADA' : formData.avatar}
              className="w-full border-b border-gray-100 py-3 focus:border-black outline-none transition-all text-[8px] font-bold text-gray-300 bg-transparent truncate"
            />
          </div>
        </div>
        
        <div className="w-full pt-8 pb-10">
          <button 
            onClick={toggleProfessional}
            className={`w-full py-5 font-black text-[10px] uppercase tracking-widest border-2 border-black active:scale-95 transition-all flex items-center justify-center space-x-2 ${formData.isProfessional ? 'bg-white text-black shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]' : 'bg-black text-white'}`}
          >
            {formData.isProfessional ? (
              <>
                <UserCircle className="w-4 h-4" />
                <span>Mudar para conta Pessoal</span>
              </>
            ) : (
              <>
                <Briefcase className="w-4 h-4" />
                <span>Mudar para conta Profissional</span>
              </>
            )}
          </button>
          
          <div className="mt-12 p-6 bg-gray-50 border-2 border-black/5 rounded-none">
            <p className="text-[8px] text-gray-300 font-black uppercase text-center leading-loose tracking-[0.2em]">
              As informações de perfil do JPVano são públicas. 
              {formData.isProfessional && " Sua conta possui métricas profissionais habilitadas."}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default EditProfileView;
