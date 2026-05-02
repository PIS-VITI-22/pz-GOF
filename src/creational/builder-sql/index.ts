/**
 * Патерн: Builder
 * Проблема: Побудова складних SQL-запитів через конкатенацію рядків є небезпечною (SQL Injection) і важко читається.
 * Анти-приклад: const query = "SELECT " + fields.join(',') + " FROM " + table + (id ? " WHERE id=" + id : "");
 */

interface SQLQueryBuilder {
    select(fields: string[]): this;
    from(table: string): this;
    where(condition: string): this;
    limit(count: number): this;
    getSQL(): string;
}

class PostgresQueryBuilder implements SQLQueryBuilder {
    private query: {
        select: string[];
        from: string;
        where: string[];
        limit?: number;
    };

    constructor() {
        this.query = { select: [], from: "", where: [] };
    }

    select(fields: string[]): this {
        this.query.select = fields;
        return this;
    }

    from(table: string): this {
        this.query.from = table;
        return this;
    }

    where(condition: string): this {
        this.query.where.push(condition);
        return this;
    }

    limit(count: number): this {
        this.query.limit = count;
        return this;
    }

    getSQL(): string {
        let sql = `SELECT ${this.query.select.length ? this.query.select.join(", ") : "*"} `;
        sql += `FROM ${this.query.from} `;
        if (this.query.where.length) {
            sql += `WHERE ${this.query.where.join(" AND ")} `;
        }
        if (this.query.limit) {
            sql += `LIMIT ${this.query.limit}`;
        }
        return sql.trim() + ";";
    }
}

export function testBuilderSQL() {
    console.log("--- Builder (SQL Query) ---");
    const builder = new PostgresQueryBuilder();

    const sql = builder
        .select(["id", "name", "email"])
        .from("users")
        .where("age >= 18")
        .where("status = 'active'")
        .limit(10)
        .getSQL();

    console.log(`Згенерований запит:\n${sql}\n`);
}