# Databases for the video

Build a template database once for each industry module. Make a fresh clone for each recording attempt or MCP inspection that needs a database. Never perform business actions on the template.

## Names and commands

- The template is called `claude_tpl_<module>`. A clone is called `claude_rec_<module>_<n>`, where `n` is the lowest number not already used.
- You may drop only `claude_tpl_*` and `claude_rec_*` databases, or a database confirmed to have been created by the current failed build. Never touch any other database or a `dep-` database.
- In this file, `db <command>` means `python3 community/odoo-bin db <command>`. Use only `db duplicate`, `db rename` and `db drop`. Never use `createdb` or `dropdb`.
- Keep track of the servers you start. To stop a server, find its process ID with `ss -ltnp | grep ':<port> '`, confirm it is your server, then run `kill <pid>`. Wait until it stops.
- Port 8099 is used only for building templates.

## The list of templates

The file `<data folder>/templates.json` lists each template and the day it was built. If the file does not exist, start with an empty list.

```json
{
  "bakery": {
    "database": "claude_tpl_bakery",
    "built": "2026-12-09"
  }
}
```

## A. Clean up (at the start of every video task)

1. List the databases with:

   ```bash
   psql -d postgres -At -c "select datname from pg_database where datname like 'claude\_%'"
   ```

2. Drop unused `claude_rec_*` databases. Check `pg_stat_activity` for active connections. Never drop a database being used by another task.
3. Drop unused templates that were built more than 7 days ago.
4. Update `templates.json` so it lists exactly the `claude_tpl_*` databases that exist. Remove entries whose databases are gone. Add missing entries using today's date if the build date is unknown.

## B. Get the template

If `templates.json` already has the module and its database exists, go to part C. Otherwise, build the template:

1. Check that port 8099 is free. If it is in use, tell the user and stop. If a database whose name matches `%-<module>-8099` already exists, ask the user before continuing. It may be theirs.
2. Start the build:

   ```bash
   ./industry/run_industry.sh -n <module> -d -r -P 8099 > <data folder>/build.log 2>&1 &
   ```

3. Check every 5 seconds, for up to 6 minutes. The build is ready when the log confirms successful initialization and `http://localhost:8099/web/login` returns HTTP 200 from the server you started.
4. If the build fails or times out, read `build.log` to find the cause. Stop the server and drop only the database confirmed to have been created by this build. Never drop a `dep-` database. Show the user the error and stop.
5. If the build succeeds, find the created database name in `build.log`. Stop the server, then run:

   ```bash
   db rename <database_name> claude_tpl_<module>
   ```

6. Confirm the template exists and add it to `templates.json` with today's date.

## C. Make a clone and start the server

1. Make a fresh clone:

   ```bash
   db duplicate claude_tpl_<module> claude_rec_<module>_<n>
   ```

2. Check that the port selected in [video.md](video.md) is free. Start Odoo on the clone:

   ```bash
   DBUS_FATAL_WARNINGS=0 python3 community/odoo-bin --addons-path=community/addons,enterprise,industry -d claude_rec_<module>_<n> --http-port=<port> > <data folder>/odoo.log 2>&1 &
   ```

   Keep `DBUS_FATAL_WARNINGS=0`. Without it, PDF printing fails on some computers.

3. Check every 5 seconds, for up to 2 minutes. Continue only when `/web/login` returns HTTP 200 from the server running on the clone.
4. If startup fails or times out, read `odoo.log`, follow part D, show the user the error and stop.

## D. After every run (passed, failed or stopped early)

Stop the clone's server and drop the clone with `db drop`. You do not need to ask the user.

Never drop the template during this step. If cleanup fails, tell the user which server or database is left.

For another recording attempt, follow part C to make a fresh clone. Never reuse a clone from a previous attempt.
