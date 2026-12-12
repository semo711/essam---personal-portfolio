import { useEffect } from 'react';
import * as Dialog from '@radix-ui/react-dialog';
import { Command } from 'cmdk';
import {
  Briefcase,
  Download,
  FolderKanban,
  Home,
  Languages,
  Laptop,
  Layers,
  Mail,
  Moon,
  Search,
  Sun,
  User,
} from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { useNavigate } from 'react-router-dom';
import { useLanguage } from '@/src/app/providers/LanguageProvider';
import { useTheme } from '@/src/app/providers/ThemeProvider';
import { SITE_CONFIG } from '@/src/lib/constants';
import { buildLocalizedPath } from '@/src/lib/utils';

interface CommandPaletteProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export function CommandPalette({ open, onOpenChange }: CommandPaletteProps) {
  const { t } = useTranslation();
  const { language, toggleLanguage } = useLanguage();
  const { setTheme } = useTheme();
  const navigate = useNavigate();

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') {
        event.preventDefault();
        onOpenChange(!open);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onOpenChange]);

  const runAction = (callback: () => void) => {
    onOpenChange(false);
    callback();
  };

  const navItems = [
    { key: 'home', path: '', label: t('nav.home'), icon: Home },
    { key: 'about', path: 'about', label: t('nav.about'), icon: User },
    { key: 'projects', path: 'projects', label: t('nav.projects'), icon: FolderKanban },
    { key: 'skills', path: 'skills', label: t('nav.skills'), icon: Layers },
    { key: 'experience', path: 'experience', label: t('nav.experience'), icon: Briefcase },
    { key: 'contact', path: 'contact', label: t('nav.contact'), icon: Mail },
  ];

  const handleDownloadCv = () => {
    const fileUrl = SITE_CONFIG.resumeFiles[language];
    const link = document.createElement('a');
    link.href = fileUrl;
    link.download = language === 'ar' ? 'Essam-Al-Shaari-CV-AR.pdf' : 'Essam-Al-Shaari-CV-EN.pdf';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <Dialog.Root open={open} onOpenChange={onOpenChange}>
      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 z-[var(--z-overlay)] bg-black/55 backdrop-blur-xs" />
        <Dialog.Content
          aria-describedby={undefined}
          className="fixed left-1/2 top-[16vh] -translate-x-1/2 z-[var(--z-modal)] w-[calc(100%-2rem)] max-w-xl rounded-[var(--radius-lg)] border border-[var(--border-subtle)] bg-[var(--bg-secondary)] shadow-[var(--shadow-lg)] overflow-hidden"
        >
          <Dialog.Title className="sr-only">{t('nav.commandPalette')}</Dialog.Title>
          <Command label={t('nav.commandPalette')} className="w-full">
            <div className="flex items-center gap-3 px-4 border-b border-[var(--border-subtle)]">
              <Search className="w-4 h-4 text-[var(--text-muted)] shrink-0" aria-hidden="true" />
              <Command.Input
                autoFocus
                placeholder={t('command.placeholder')}
                className="w-full h-13 bg-transparent text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:outline-none"
              />
            </div>

            <Command.List className="max-h-[340px] overflow-y-auto p-2">
              <Command.Empty className="py-10 text-center text-sm text-[var(--text-secondary)]">
                {t('command.empty')}
              </Command.Empty>

              <Command.Group
                heading={t('command.navigationGroup')}
                className="[&_[cmdk-group-heading]]:px-3 [&_[cmdk-group-heading]]:py-2 [&_[cmdk-group-heading]]:text-xs [&_[cmdk-group-heading]]:font-medium [&_[cmdk-group-heading]]:text-[var(--text-muted)]"
              >
                {navItems.map(({ key, path, label, icon: Icon }) => (
                  <Command.Item
                    key={key}
                    value={`${label} ${key}`}
                    onSelect={() => runAction(() => navigate(buildLocalizedPath(language, path)))}
                    className="flex items-center gap-3 px-3 py-2.5 rounded-[var(--radius-sm)] text-sm text-[var(--text-primary)] cursor-pointer select-none data-[selected=true]:bg-[var(--surface-elevated)] data-[selected=true]:text-[var(--accent-gold)]"
                  >
                    <Icon className="w-4 h-4 shrink-0" aria-hidden="true" />
                    <span>{label}</span>
                  </Command.Item>
                ))}
              </Command.Group>

              <Command.Separator className="my-2 h-px bg-[var(--border-subtle)]" />

              <Command.Group
                heading={t('command.actionsGroup')}
                className="[&_[cmdk-group-heading]]:px-3 [&_[cmdk-group-heading]]:py-2 [&_[cmdk-group-heading]]:text-xs [&_[cmdk-group-heading]]:font-medium [&_[cmdk-group-heading]]:text-[var(--text-muted)]"
              >
                <Command.Item
                  value={`${t('command.themeLight')} light theme`}
                  onSelect={() => runAction(() => setTheme('light'))}
                  className="flex items-center gap-3 px-3 py-2.5 rounded-[var(--radius-sm)] text-sm text-[var(--text-primary)] cursor-pointer select-none data-[selected=true]:bg-[var(--surface-elevated)] data-[selected=true]:text-[var(--accent-gold)]"
                >
                  <Sun className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>{t('command.themeLight')}</span>
                </Command.Item>

                <Command.Item
                  value={`${t('command.themeDark')} dark theme`}
                  onSelect={() => runAction(() => setTheme('dark'))}
                  className="flex items-center gap-3 px-3 py-2.5 rounded-[var(--radius-sm)] text-sm text-[var(--text-primary)] cursor-pointer select-none data-[selected=true]:bg-[var(--surface-elevated)] data-[selected=true]:text-[var(--accent-gold)]"
                >
                  <Moon className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>{t('command.themeDark')}</span>
                </Command.Item>

                <Command.Item
                  value={`${t('command.themeSystem')} system theme`}
                  onSelect={() => runAction(() => setTheme('system'))}
                  className="flex items-center gap-3 px-3 py-2.5 rounded-[var(--radius-sm)] text-sm text-[var(--text-primary)] cursor-pointer select-none data-[selected=true]:bg-[var(--surface-elevated)] data-[selected=true]:text-[var(--accent-gold)]"
                >
                  <Laptop className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>{t('command.themeSystem')}</span>
                </Command.Item>

                <Command.Item
                  value={`${t('command.switchLang')} language arabic english`}
                  onSelect={() => runAction(() => toggleLanguage())}
                  className="flex items-center gap-3 px-3 py-2.5 rounded-[var(--radius-sm)] text-sm text-[var(--text-primary)] cursor-pointer select-none data-[selected=true]:bg-[var(--surface-elevated)] data-[selected=true]:text-[var(--accent-gold)]"
                >
                  <Languages className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>{t('command.switchLang')}</span>
                </Command.Item>

                <Command.Item
                  value={`${t('command.downloadCv')} resume pdf cv`}
                  onSelect={() => runAction(handleDownloadCv)}
                  className="flex items-center gap-3 px-3 py-2.5 rounded-[var(--radius-sm)] text-sm text-[var(--text-primary)] cursor-pointer select-none data-[selected=true]:bg-[var(--surface-elevated)] data-[selected=true]:text-[var(--accent-gold)]"
                >
                  <Download className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>{t('command.downloadCv')}</span>
                </Command.Item>
              </Command.Group>
            </Command.List>

            <div className="flex items-center justify-between px-4 py-2.5 border-t border-[var(--border-subtle)] bg-[var(--surface-elevated)]/60 text-xs text-[var(--text-muted)]">
              <span>ESSAM.</span>
              <span>{t('command.hint')}</span>
            </div>
          </Command>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
