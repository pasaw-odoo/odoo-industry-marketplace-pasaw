# Databases for the video

Each walk-through and each recording needs a clean database. So build a **template** database once for each module, and make a new **clone** of the template for each run.

## Names and commands

- The template is called `claude_tpl_<module>`. A clone is called `claude_rec_<module>_<n>`, where `n` is the lowest number that is not used yet.
- You may drop only databases that start with `claude_tpl_` or `claude_rec_`, and the database of a failed build. Never touch any other database, and never touch a `dep-` database.
- In this file, `db <command>` means `PATH=$PWD/.venv/bin:$PATH python3 community/odoo-bin db <command>`. Use only `db duplicate`, `db rename` and `db drop`. Don't use `createdb` or `dropdb`.
- To stop a server, find its process id with `ss -ltnp | grep ':<port> '`, then run `kill <pid>`.
- Port 8099 is used only for building templates (part B).

## The list of templates

The file `<data folder>/templates.json` lists each template and the day it was built. If the file does not exist, there are no templates yet.
```json
{ "bakery": { "database": "claude_tpl_bakery", "built": "2026-12-09" } }
```

## A. Clean up (at the start of every video task)

1. List the databases with `psql -d postgres -At -c "select datname from pg_database where datname like 'claude\_%'"`.
2. Drop every `claude_rec_*` database that nothing is connected to. You can check this in `pg_stat_activity`.
3. Drop every template that was built more than 7 days ago.
4. Update `templates.json` so that it lists exactly the `claude_tpl_*` databases that exist. Remove an entry if its database is gone, and add a database if it is missing from the file (use today's date).

## B. Get the template

If `templates.json` already has the module, go to part C. If not, build the template:
1. If a database whose name matches `%-<module>-8099` exists, ask the user before you go on, because it may be theirs.
2. Start the build:
   ```bash
   PATH=$PWD/.venv/bin:$PATH ./industry/run_industry.sh -n <module> -d -r -P 8099 > <data folder>/build.log 2>&1 &
   ```
   Check every 5 seconds, for up to 6 minutes. The build worked when `http://localhost:8099/web/login` answers `200`. It failed when `build.log` shows `Traceback` or `CRITICAL`.
3. If the build failed, stop the server and drop the database named on the `Industries:` line of `build.log`. Then show the user the error and stop. If `build.log` has no `Copying database` line, also tell the user that the `dep-` database is broken.
4. If the build worked, stop the server and run `db rename <name from build.log> claude_tpl_<module>`. Then add the template to `templates.json` with today's date.

## C. Make a clone and start the server

1. Make the clone with `db duplicate claude_tpl_<module> claude_rec_<module>_<n>`.
2. Start Odoo on the clone, using the port from [video.md](video.md), step 1:
   ```bash
   DBUS_FATAL_WARNINGS=0 PATH=$PWD/.venv/bin:$PATH python3 community/odoo-bin --addons-path=community/addons,enterprise,industry -d claude_rec_<module>_<n> --http-port=<port> > <data folder>/odoo.log 2>&1 &
   ```
   Keep `DBUS_FATAL_WARNINGS=0`. Without it, PDF printing fails on some computers.

## D. After every run (passed, failed, or stopped early)

Stop the server and drop the clone with `db drop`. You don't need to ask the user. Never drop the template. If a drop fails, tell the user which database is left.
