import { motion } from 'framer-motion';
import type { Choice } from '../../types';
import { Button } from './Button';

interface ChoiceItemProps {
  choice: Choice;
  index: number;
  editing: boolean;
  onEdit: (id: string) => void;
  onDelete: (id: string) => void;
  onSave: (id: string, text: string) => void;
  onCancel: () => void;
  editText: string;
  setEditText: (t: string) => void;
}

export function ChoiceItem({
  choice,
  index,
  editing,
  onEdit,
  onDelete,
  onSave,
  onCancel,
  editText,
  setEditText,
}: ChoiceItemProps) {
  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') onSave(choice.id, editText);
    if (e.key === 'Escape') onCancel();
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -10 }}
      className="flex items-center gap-3 p-3 rounded-xl border border-border bg-card/50 text-foreground transition-colors"
    >
      <span className="w-6 text-muted-foreground text-sm font-medium">{index + 1}</span>
      {editing ? (
        <input
          className="flex-1 px-3 py-2 rounded-lg border border-input bg-background text-sm outline-none focus:border-ring focus:ring-1 focus:ring-ring"
          value={editText}
          onChange={(e) => setEditText(e.target.value)}
          onKeyDown={handleKeyDown}
          autoFocus
        />
      ) : (
        <span className="flex-1 text-sm text-foreground truncate">{choice.text}</span>
      )}
      <div className="flex items-center gap-2">
        {!editing ? (
          <>
            <Button variant="ghost" size="sm" onClick={() => onEdit(choice.id)} aria-label="Tahrirlash">
              <span className="sr-only">Tahrirlash</span>
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.418-9a4.41 4.41 0 01-1.418.563m0 0a4.41 4.41 0 01-1.418-.563m0 0c-.862-.307-1.794.018-1.958.563m0 0c-.123.546-.486 1.055-1.01 1.485m0 0c-.525.43-.832.993-1.004 1.485m0 0c-.172.492-.337 1.01-.495 1.485m0 0c-.158.475-.315.955-.454 1.414m0 0c-.139.459-.263.918-.365 1.362m0 0c-.102.444-.185.88-.25 1.297m0 0c-.065.417-.111.826-.14 1.206m0 0c-.029.38-.039.75-.039 1.099 0 .35.01.701.039 1.099m0 0c.029.38.075.789.14 1.206m0 0c.065.417.148.853.25 1.297m0 0c.102.444.226.903.365 1.362m0 0c.139.459.296.938.454 1.414m0 0c.158.475.323.993.495 1.485m0 0c.172.492.479 1.055 1.004 1.485m0 0 .525.43M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
              </svg>
            </Button>
            <Button variant="danger" size="sm" onClick={() => onDelete(choice.id)} aria-label="O'chirish">
              <span className="sr-only">O'chirish</span>
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M20 12H4" />
              </svg>
            </Button>
          </>
        ) : (
          <>
            <Button variant="primary" size="sm" onClick={() => onSave(choice.id, editText)} disabled={!editText.trim()}>
              Saqlash
            </Button>
            <Button variant="outline" size="sm" onClick={onCancel}>
              Bekor
            </Button>
          </>
        )}
      </div>
    </motion.div>
  );
}

export interface ChoicesListProps {
  choices: Choice[];
  editingId: string | null;
  editText: string;
  setEditText: (t: string) => void;
  onEdit: (id: string) => void;
  onSave: (id: string, text: string) => void;
  onCancel: () => void;
  onDelete: (id: string) => void;
}

export function ChoicesList({
  choices,
  editingId,
  editText,
  setEditText,
  onEdit,
  onSave,
  onCancel,
  onDelete,
}: ChoicesListProps) {
  return (
    <div className="space-y-2">
      {choices.map((choice, index) => (
        <ChoiceItem
          key={choice.id}
          choice={choice}
          index={index}
          editing={editingId === choice.id}
          onEdit={onEdit}
          onDelete={onDelete}
          onSave={onSave}
          onCancel={onCancel}
          editText={editText}
          setEditText={setEditText}
        />
      ))}
    </div>
  );
}
