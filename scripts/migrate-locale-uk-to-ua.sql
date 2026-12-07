-- Переименование локали фронтенда/CMS: uk -> ua.
--
-- Payload хранит локали в двух видах:
--   1. enum-типы (_locales и enum__*_v_published_locale) — значение переименовываем
--      через ALTER TYPE ... RENAME VALUE, данные обновляются автоматически;
--   2. text-колонки _locale у локализуемых массивов/блоков — обновляем UPDATE.
--
-- Скрипт идемпотентен: повторный запуск ничего не изменит.
--
-- Запуск:
--   psql "$DATABASE_URL" -f scripts/migrate-locale-uk-to-ua.sql
--
-- Перед запуском на продакшене сделайте резервную копию БД.

BEGIN;

-- 1. Enum-типы, содержащие значение 'uk'
DO $$
DECLARE
	rec record;
BEGIN
	FOR rec IN
		SELECT n.nspname AS schema_name, t.typname AS type_name
		FROM pg_type t
		JOIN pg_namespace n ON n.oid = t.typnamespace
		JOIN pg_enum e ON e.enumtypid = t.oid
		WHERE n.nspname = 'public'
			AND e.enumlabel = 'uk'
	LOOP
		EXECUTE format(
			'ALTER TYPE %I.%I RENAME VALUE ''uk'' TO ''ua''',
			rec.schema_name,
			rec.type_name
		);
	END LOOP;
END
$$;

-- 2. Текстовые колонки с кодом локали
DO $$
DECLARE
	rec record;
BEGIN
	FOR rec IN
		SELECT c.table_schema, c.table_name, c.column_name
		FROM information_schema.columns c
		WHERE c.table_schema = 'public'
			AND c.column_name IN ('_locale', 'published_locale')
			AND c.data_type IN ('text', 'character varying')
	LOOP
		EXECUTE format(
			'UPDATE %I.%I SET %I = ''ua'' WHERE %I = ''uk''',
			rec.table_schema,
			rec.table_name,
			rec.column_name,
			rec.column_name
		);
	END LOOP;
END
$$;

COMMIT;
