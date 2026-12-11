# Concha Rock Santos — Portal Oficial e CMS

Aplicação monolítica em **PHP / Laravel**, **Blade**, **HTML5**, **CSS3**, **JavaScript vanilla** e **SQLite** (sem Node.js, npm, Vite ou React), desenvolvida conforme o [PRD_Concha_Rock_Santos_PHP_v2.md](PRD_Concha_Rock_Santos_PHP_v2.md).

## Requisitos
- PHP 8.2+ (`pdo_sqlite`, `sqlite3`, `gd`, `mbstring`, `openssl`, `fileinfo`)
- Composer

## Instalação Local
```sh
composer install
cp .env.example .env
php artisan key:generate
php artisan migrate --seed
php artisan storage:link
php artisan serve
```

## Acesso Administrativo
- **URL:** `/admin`
- **E-mail inicial (seeder):** `admin@concharock.com.br`
- **Senha inicial:** `ConchaRock@2026` (altere após o primeiro login ou defina `ADMIN_INITIAL_PASSWORD` no `.env`).

## Testes
```sh
php artisan test
```

## Documentação
- [Plano de Implementação](docs/implementation-plan.md)
- [Arquitetura Técnica](docs/architecture.md)
- [Inventário de Conteúdo](docs/content-inventory.md)
- [Backlog e Critérios de Aceite](docs/backlog.md)
- [Deploy e Backup SQLite](docs/deploy-and-backup.md)
