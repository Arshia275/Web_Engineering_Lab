module.exports = [
"[externals]/node:crypto [external] (node:crypto, cjs)", ((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("node:crypto", () => require("node:crypto"));

module.exports = mod;
}),
"[project]/OpenEnded/webopen/app/actions.ts [app-rsc] (ecmascript)", ((__turbopack_context__) => {
"use strict";

return __turbopack_context__.a(async (__turbopack_handle_async_dependencies__, __turbopack_async_result__) => { try {
/* __next_internal_action_entry_do_not_use__ [{"009daa8b3eb4b54c793be0460cf0e90ea1d94f92c6":{"name":"logout"},"40064eebb6e61c17d9844534df94665c1497a8d14d":{"name":"leaveGroup"},"40daeb9a72d359eb813e01f755d97cab8315df65d7":{"name":"deleteGroup"},"6043616e0b48a387f5c330313e341c9800551639a4":{"name":"register"},"605fcbf4428994a1738106e509f80dafaeaaa41987":{"name":"login"},"60d44e81241cfd39ec655d3d40ba00fb734440f1d4":{"name":"joinGroup"},"60d6600f1ac89975705a975a75698b077ad4f011ef":{"name":"createGroup"}},"OpenEnded/webopen/app/actions.ts",""] */ __turbopack_context__.s([
    "createGroup",
    ()=>createGroup,
    "deleteGroup",
    ()=>deleteGroup,
    "joinGroup",
    ()=>joinGroup,
    "leaveGroup",
    ()=>leaveGroup,
    "login",
    ()=>login,
    "logout",
    ()=>logout,
    "register",
    ()=>register
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$OpenEnded$2f$webopen$2f$node_modules$2f$next$2f$dist$2f$build$2f$webpack$2f$loaders$2f$next$2d$flight$2d$loader$2f$server$2d$reference$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/OpenEnded/webopen/node_modules/next/dist/build/webpack/loaders/next-flight-loader/server-reference.js [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$OpenEnded$2f$webopen$2f$node_modules$2f$next$2f$dist$2f$api$2f$navigation$2e$react$2d$server$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/OpenEnded/webopen/node_modules/next/dist/api/navigation.react-server.js [app-rsc] (ecmascript) <locals>");
var __TURBOPACK__imported__module__$5b$project$5d2f$OpenEnded$2f$webopen$2f$node_modules$2f$next$2f$dist$2f$client$2f$components$2f$navigation$2e$react$2d$server$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/OpenEnded/webopen/node_modules/next/dist/client/components/navigation.react-server.js [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$OpenEnded$2f$webopen$2f$node_modules$2f$next$2f$cache$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/OpenEnded/webopen/node_modules/next/cache.js [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$OpenEnded$2f$webopen$2f$node_modules$2f$drizzle$2d$orm$2f$sql$2f$expressions$2f$conditions$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/OpenEnded/webopen/node_modules/drizzle-orm/sql/expressions/conditions.js [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$OpenEnded$2f$webopen$2f$node_modules$2f$drizzle$2d$orm$2f$sql$2f$functions$2f$aggregate$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/OpenEnded/webopen/node_modules/drizzle-orm/sql/functions/aggregate.js [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$OpenEnded$2f$webopen$2f$db$2f$client$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/OpenEnded/webopen/db/client.ts [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$OpenEnded$2f$webopen$2f$db$2f$schema$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/OpenEnded/webopen/db/schema.ts [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$OpenEnded$2f$webopen$2f$lib$2f$password$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/OpenEnded/webopen/lib/password.ts [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$OpenEnded$2f$webopen$2f$lib$2f$session$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/OpenEnded/webopen/lib/session.ts [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$OpenEnded$2f$webopen$2f$node_modules$2f$next$2f$dist$2f$build$2f$webpack$2f$loaders$2f$next$2d$flight$2d$loader$2f$action$2d$validate$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/OpenEnded/webopen/node_modules/next/dist/build/webpack/loaders/next-flight-loader/action-validate.js [app-rsc] (ecmascript)");
var __turbopack_async_dependencies__ = __turbopack_handle_async_dependencies__([
    __TURBOPACK__imported__module__$5b$project$5d2f$OpenEnded$2f$webopen$2f$db$2f$client$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__,
    __TURBOPACK__imported__module__$5b$project$5d2f$OpenEnded$2f$webopen$2f$lib$2f$session$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__
]);
[__TURBOPACK__imported__module__$5b$project$5d2f$OpenEnded$2f$webopen$2f$db$2f$client$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__, __TURBOPACK__imported__module__$5b$project$5d2f$OpenEnded$2f$webopen$2f$lib$2f$session$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__] = __turbopack_async_dependencies__.then ? (await __turbopack_async_dependencies__)() : __turbopack_async_dependencies__;
;
;
;
;
;
;
;
;
const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const text = (fd, key)=>String(fd.get(key) ?? "").trim();
function parseId(value) {
    if (!/^\d{1,9}$/.test(value)) return null;
    return Number(value);
}
function isUniqueViolation(e) {
    const cause = e.cause ?? e;
    return cause?.code === "23505";
}
async function requireUser() {
    const user = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$OpenEnded$2f$webopen$2f$lib$2f$session$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["getCurrentUser"])();
    if (!user) (0, __TURBOPACK__imported__module__$5b$project$5d2f$OpenEnded$2f$webopen$2f$node_modules$2f$next$2f$dist$2f$client$2f$components$2f$navigation$2e$react$2d$server$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["redirect"])("/login");
    return user;
}
async function register(_prev, fd) {
    const name = text(fd, "name");
    const email = text(fd, "email").toLowerCase();
    const password = String(fd.get("password") ?? "");
    if (!name || name.length > 50) return {
        error: "Name is required (at most 50 characters)."
    };
    if (!EMAIL.test(email) || email.length > 100) return {
        error: "Enter a valid email address."
    };
    if (password.length < 8 || password.length > 100) {
        return {
            error: "Password must be 8 to 100 characters."
        };
    }
    let userId;
    try {
        const [row] = await __TURBOPACK__imported__module__$5b$project$5d2f$OpenEnded$2f$webopen$2f$db$2f$client$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["db"].insert(__TURBOPACK__imported__module__$5b$project$5d2f$OpenEnded$2f$webopen$2f$db$2f$schema$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["users"]).values({
            name,
            email,
            passwordHash: (0, __TURBOPACK__imported__module__$5b$project$5d2f$OpenEnded$2f$webopen$2f$lib$2f$password$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["hashPassword"])(password)
        }).returning({
            id: __TURBOPACK__imported__module__$5b$project$5d2f$OpenEnded$2f$webopen$2f$db$2f$schema$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["users"].id
        });
        userId = row.id;
    } catch (e) {
        if (isUniqueViolation(e)) return {
            error: "That email is already registered."
        };
        throw e;
    }
    await (0, __TURBOPACK__imported__module__$5b$project$5d2f$OpenEnded$2f$webopen$2f$lib$2f$session$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["createSession"])(userId);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$OpenEnded$2f$webopen$2f$node_modules$2f$next$2f$dist$2f$client$2f$components$2f$navigation$2e$react$2d$server$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["redirect"])("/");
}
async function login(_prev, fd) {
    const email = text(fd, "email").toLowerCase();
    const password = String(fd.get("password") ?? "");
    const [user] = await __TURBOPACK__imported__module__$5b$project$5d2f$OpenEnded$2f$webopen$2f$db$2f$client$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["db"].select().from(__TURBOPACK__imported__module__$5b$project$5d2f$OpenEnded$2f$webopen$2f$db$2f$schema$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["users"]).where((0, __TURBOPACK__imported__module__$5b$project$5d2f$OpenEnded$2f$webopen$2f$node_modules$2f$drizzle$2d$orm$2f$sql$2f$expressions$2f$conditions$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["eq"])(__TURBOPACK__imported__module__$5b$project$5d2f$OpenEnded$2f$webopen$2f$db$2f$schema$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["users"].email, email));
    // The same message for "no such user" and "wrong password".
    if (!user || !(0, __TURBOPACK__imported__module__$5b$project$5d2f$OpenEnded$2f$webopen$2f$lib$2f$password$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["verifyPassword"])(password, user.passwordHash)) {
        return {
            error: "Wrong email or password."
        };
    }
    await (0, __TURBOPACK__imported__module__$5b$project$5d2f$OpenEnded$2f$webopen$2f$lib$2f$session$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["createSession"])(user.id);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$OpenEnded$2f$webopen$2f$node_modules$2f$next$2f$dist$2f$client$2f$components$2f$navigation$2e$react$2d$server$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["redirect"])("/");
}
async function logout() {
    await (0, __TURBOPACK__imported__module__$5b$project$5d2f$OpenEnded$2f$webopen$2f$lib$2f$session$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["destroySession"])();
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$OpenEnded$2f$webopen$2f$node_modules$2f$next$2f$dist$2f$client$2f$components$2f$navigation$2e$react$2d$server$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["redirect"])("/");
}
async function createGroup(_prev, fd) {
    const user = await requireUser(); // the owner comes from the session, never from the form
    const title = text(fd, "title");
    const course = text(fd, "course");
    const description = text(fd, "description");
    const seatsRaw = text(fd, "seatLimit");
    if (!title) return {
        error: "Title is required."
    };
    if (title.length < 3 || title.length > 80) return {
        error: "Title must be 3 to 80 characters."
    };
    if (!course) return {
        error: "Course is required."
    };
    if (course.length > 30) return {
        error: "Course must be at most 30 characters."
    };
    if (!description) return {
        error: "Description is required."
    };
    if (description.length > 500) return {
        error: "Description must be at most 500 characters."
    };
    if (!/^\d{1,3}$/.test(seatsRaw)) return {
        error: "Seats must be a whole number."
    };
    const seatLimit = Number(seatsRaw);
    if (seatLimit < 2 || seatLimit > 50) return {
        error: "Seats must be between 2 and 50."
    };
    const id = await __TURBOPACK__imported__module__$5b$project$5d2f$OpenEnded$2f$webopen$2f$db$2f$client$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["db"].transaction(async (tx)=>{
        const [group] = await tx.insert(__TURBOPACK__imported__module__$5b$project$5d2f$OpenEnded$2f$webopen$2f$db$2f$schema$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["groups"]).values({
            title,
            course,
            description,
            seatLimit,
            ownerId: user.id
        }).returning({
            id: __TURBOPACK__imported__module__$5b$project$5d2f$OpenEnded$2f$webopen$2f$db$2f$schema$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["groups"].id
        });
        // The creator takes the first seat.
        await tx.insert(__TURBOPACK__imported__module__$5b$project$5d2f$OpenEnded$2f$webopen$2f$db$2f$schema$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["groupMembers"]).values({
            groupId: group.id,
            userId: user.id
        });
        return group.id;
    });
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$OpenEnded$2f$webopen$2f$node_modules$2f$next$2f$dist$2f$client$2f$components$2f$navigation$2e$react$2d$server$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["redirect"])(`/groups/${id}`);
}
class JoinError extends Error {
}
async function joinGroup(_prev, fd) {
    const user = await requireUser();
    const groupId = parseId(text(fd, "groupId"));
    if (groupId === null) return {
        error: "Group not found."
    };
    try {
        await __TURBOPACK__imported__module__$5b$project$5d2f$OpenEnded$2f$webopen$2f$db$2f$client$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["db"].transaction(async (tx)=>{
            // Lock the group row so two students cannot take the last seat together.
            const [group] = await tx.select().from(__TURBOPACK__imported__module__$5b$project$5d2f$OpenEnded$2f$webopen$2f$db$2f$schema$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["groups"]).where((0, __TURBOPACK__imported__module__$5b$project$5d2f$OpenEnded$2f$webopen$2f$node_modules$2f$drizzle$2d$orm$2f$sql$2f$expressions$2f$conditions$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["eq"])(__TURBOPACK__imported__module__$5b$project$5d2f$OpenEnded$2f$webopen$2f$db$2f$schema$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["groups"].id, groupId)).for("update");
            if (!group) throw new JoinError("Group not found.");
            const [{ taken }] = await tx.select({
                taken: (0, __TURBOPACK__imported__module__$5b$project$5d2f$OpenEnded$2f$webopen$2f$node_modules$2f$drizzle$2d$orm$2f$sql$2f$functions$2f$aggregate$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["count"])()
            }).from(__TURBOPACK__imported__module__$5b$project$5d2f$OpenEnded$2f$webopen$2f$db$2f$schema$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["groupMembers"]).where((0, __TURBOPACK__imported__module__$5b$project$5d2f$OpenEnded$2f$webopen$2f$node_modules$2f$drizzle$2d$orm$2f$sql$2f$expressions$2f$conditions$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["eq"])(__TURBOPACK__imported__module__$5b$project$5d2f$OpenEnded$2f$webopen$2f$db$2f$schema$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["groupMembers"].groupId, groupId));
            if (taken >= group.seatLimit) throw new JoinError("This group is full.");
            await tx.insert(__TURBOPACK__imported__module__$5b$project$5d2f$OpenEnded$2f$webopen$2f$db$2f$schema$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["groupMembers"]).values({
                groupId,
                userId: user.id
            });
        });
    } catch (e) {
        if (e instanceof JoinError) return {
            error: e.message
        };
        if (isUniqueViolation(e)) return {
            error: "You already joined this group."
        };
        throw e;
    }
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$OpenEnded$2f$webopen$2f$node_modules$2f$next$2f$cache$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["revalidatePath"])(`/groups/${groupId}`);
    return {};
}
async function leaveGroup(fd) {
    const user = await requireUser();
    const groupId = parseId(text(fd, "groupId"));
    if (groupId === null) (0, __TURBOPACK__imported__module__$5b$project$5d2f$OpenEnded$2f$webopen$2f$node_modules$2f$next$2f$dist$2f$client$2f$components$2f$navigation$2e$react$2d$server$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["notFound"])();
    const [group] = await __TURBOPACK__imported__module__$5b$project$5d2f$OpenEnded$2f$webopen$2f$db$2f$client$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["db"].select().from(__TURBOPACK__imported__module__$5b$project$5d2f$OpenEnded$2f$webopen$2f$db$2f$schema$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["groups"]).where((0, __TURBOPACK__imported__module__$5b$project$5d2f$OpenEnded$2f$webopen$2f$node_modules$2f$drizzle$2d$orm$2f$sql$2f$expressions$2f$conditions$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["eq"])(__TURBOPACK__imported__module__$5b$project$5d2f$OpenEnded$2f$webopen$2f$db$2f$schema$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["groups"].id, groupId));
    if (!group) (0, __TURBOPACK__imported__module__$5b$project$5d2f$OpenEnded$2f$webopen$2f$node_modules$2f$next$2f$dist$2f$client$2f$components$2f$navigation$2e$react$2d$server$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["notFound"])();
    if (group.ownerId !== user.id) {
        await __TURBOPACK__imported__module__$5b$project$5d2f$OpenEnded$2f$webopen$2f$db$2f$client$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["db"].delete(__TURBOPACK__imported__module__$5b$project$5d2f$OpenEnded$2f$webopen$2f$db$2f$schema$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["groupMembers"]).where((0, __TURBOPACK__imported__module__$5b$project$5d2f$OpenEnded$2f$webopen$2f$node_modules$2f$drizzle$2d$orm$2f$sql$2f$expressions$2f$conditions$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["and"])((0, __TURBOPACK__imported__module__$5b$project$5d2f$OpenEnded$2f$webopen$2f$node_modules$2f$drizzle$2d$orm$2f$sql$2f$expressions$2f$conditions$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["eq"])(__TURBOPACK__imported__module__$5b$project$5d2f$OpenEnded$2f$webopen$2f$db$2f$schema$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["groupMembers"].groupId, groupId), (0, __TURBOPACK__imported__module__$5b$project$5d2f$OpenEnded$2f$webopen$2f$node_modules$2f$drizzle$2d$orm$2f$sql$2f$expressions$2f$conditions$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["eq"])(__TURBOPACK__imported__module__$5b$project$5d2f$OpenEnded$2f$webopen$2f$db$2f$schema$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["groupMembers"].userId, user.id)));
    }
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$OpenEnded$2f$webopen$2f$node_modules$2f$next$2f$cache$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["revalidatePath"])(`/groups/${groupId}`);
}
async function deleteGroup(fd) {
    const user = await requireUser();
    const groupId = parseId(text(fd, "groupId"));
    if (groupId === null) (0, __TURBOPACK__imported__module__$5b$project$5d2f$OpenEnded$2f$webopen$2f$node_modules$2f$next$2f$dist$2f$client$2f$components$2f$navigation$2e$react$2d$server$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["notFound"])();
    const [group] = await __TURBOPACK__imported__module__$5b$project$5d2f$OpenEnded$2f$webopen$2f$db$2f$client$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["db"].select().from(__TURBOPACK__imported__module__$5b$project$5d2f$OpenEnded$2f$webopen$2f$db$2f$schema$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["groups"]).where((0, __TURBOPACK__imported__module__$5b$project$5d2f$OpenEnded$2f$webopen$2f$node_modules$2f$drizzle$2d$orm$2f$sql$2f$expressions$2f$conditions$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["eq"])(__TURBOPACK__imported__module__$5b$project$5d2f$OpenEnded$2f$webopen$2f$db$2f$schema$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["groups"].id, groupId));
    // Ownership is checked here, not only by hiding the button.
    if (!group || group.ownerId !== user.id) (0, __TURBOPACK__imported__module__$5b$project$5d2f$OpenEnded$2f$webopen$2f$node_modules$2f$next$2f$dist$2f$client$2f$components$2f$navigation$2e$react$2d$server$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["notFound"])();
    await __TURBOPACK__imported__module__$5b$project$5d2f$OpenEnded$2f$webopen$2f$db$2f$client$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["db"].delete(__TURBOPACK__imported__module__$5b$project$5d2f$OpenEnded$2f$webopen$2f$db$2f$schema$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["groups"]).where((0, __TURBOPACK__imported__module__$5b$project$5d2f$OpenEnded$2f$webopen$2f$node_modules$2f$drizzle$2d$orm$2f$sql$2f$expressions$2f$conditions$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["eq"])(__TURBOPACK__imported__module__$5b$project$5d2f$OpenEnded$2f$webopen$2f$db$2f$schema$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["groups"].id, groupId)); // members are removed by ON DELETE CASCADE
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$OpenEnded$2f$webopen$2f$node_modules$2f$next$2f$dist$2f$client$2f$components$2f$navigation$2e$react$2d$server$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["redirect"])("/");
}
;
(0, __TURBOPACK__imported__module__$5b$project$5d2f$OpenEnded$2f$webopen$2f$node_modules$2f$next$2f$dist$2f$build$2f$webpack$2f$loaders$2f$next$2d$flight$2d$loader$2f$action$2d$validate$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["ensureServerEntryExports"])([
    register,
    login,
    logout,
    createGroup,
    joinGroup,
    leaveGroup,
    deleteGroup
]);
(0, __TURBOPACK__imported__module__$5b$project$5d2f$OpenEnded$2f$webopen$2f$node_modules$2f$next$2f$dist$2f$build$2f$webpack$2f$loaders$2f$next$2d$flight$2d$loader$2f$server$2d$reference$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["registerServerReference"])(register, "6043616e0b48a387f5c330313e341c9800551639a4", null);
(0, __TURBOPACK__imported__module__$5b$project$5d2f$OpenEnded$2f$webopen$2f$node_modules$2f$next$2f$dist$2f$build$2f$webpack$2f$loaders$2f$next$2d$flight$2d$loader$2f$server$2d$reference$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["registerServerReference"])(login, "605fcbf4428994a1738106e509f80dafaeaaa41987", null);
(0, __TURBOPACK__imported__module__$5b$project$5d2f$OpenEnded$2f$webopen$2f$node_modules$2f$next$2f$dist$2f$build$2f$webpack$2f$loaders$2f$next$2d$flight$2d$loader$2f$server$2d$reference$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["registerServerReference"])(logout, "009daa8b3eb4b54c793be0460cf0e90ea1d94f92c6", null);
(0, __TURBOPACK__imported__module__$5b$project$5d2f$OpenEnded$2f$webopen$2f$node_modules$2f$next$2f$dist$2f$build$2f$webpack$2f$loaders$2f$next$2d$flight$2d$loader$2f$server$2d$reference$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["registerServerReference"])(createGroup, "60d6600f1ac89975705a975a75698b077ad4f011ef", null);
(0, __TURBOPACK__imported__module__$5b$project$5d2f$OpenEnded$2f$webopen$2f$node_modules$2f$next$2f$dist$2f$build$2f$webpack$2f$loaders$2f$next$2d$flight$2d$loader$2f$server$2d$reference$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["registerServerReference"])(joinGroup, "60d44e81241cfd39ec655d3d40ba00fb734440f1d4", null);
(0, __TURBOPACK__imported__module__$5b$project$5d2f$OpenEnded$2f$webopen$2f$node_modules$2f$next$2f$dist$2f$build$2f$webpack$2f$loaders$2f$next$2d$flight$2d$loader$2f$server$2d$reference$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["registerServerReference"])(leaveGroup, "40064eebb6e61c17d9844534df94665c1497a8d14d", null);
(0, __TURBOPACK__imported__module__$5b$project$5d2f$OpenEnded$2f$webopen$2f$node_modules$2f$next$2f$dist$2f$build$2f$webpack$2f$loaders$2f$next$2d$flight$2d$loader$2f$server$2d$reference$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["registerServerReference"])(deleteGroup, "40daeb9a72d359eb813e01f755d97cab8315df65d7", null);
__turbopack_async_result__();
} catch(e) { __turbopack_async_result__(e); } }, false);}),
"[project]/OpenEnded/webopen/app/layout.tsx [app-rsc] (ecmascript)", ((__turbopack_context__) => {
"use strict";

return __turbopack_context__.a(async (__turbopack_handle_async_dependencies__, __turbopack_async_result__) => { try {
__turbopack_context__.s([
    "default",
    ()=>RootLayout,
    "metadata",
    ()=>metadata
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$OpenEnded$2f$webopen$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/OpenEnded/webopen/node_modules/next/dist/server/route-modules/app-page/vendored/rsc/react-jsx-dev-runtime.js [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$OpenEnded$2f$webopen$2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$react$2d$server$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/OpenEnded/webopen/node_modules/next/dist/client/app-dir/link.react-server.js [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$OpenEnded$2f$webopen$2f$app$2f$actions$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/OpenEnded/webopen/app/actions.ts [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$OpenEnded$2f$webopen$2f$lib$2f$session$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/OpenEnded/webopen/lib/session.ts [app-rsc] (ecmascript)");
var __turbopack_async_dependencies__ = __turbopack_handle_async_dependencies__([
    __TURBOPACK__imported__module__$5b$project$5d2f$OpenEnded$2f$webopen$2f$app$2f$actions$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__,
    __TURBOPACK__imported__module__$5b$project$5d2f$OpenEnded$2f$webopen$2f$lib$2f$session$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__
]);
[__TURBOPACK__imported__module__$5b$project$5d2f$OpenEnded$2f$webopen$2f$app$2f$actions$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__, __TURBOPACK__imported__module__$5b$project$5d2f$OpenEnded$2f$webopen$2f$lib$2f$session$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__] = __turbopack_async_dependencies__.then ? (await __turbopack_async_dependencies__)() : __turbopack_async_dependencies__;
;
;
;
;
;
const metadata = {
    title: "Study Groups",
    description: "Create and join study groups for your courses."
};
async function RootLayout({ children }) {
    const user = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$OpenEnded$2f$webopen$2f$lib$2f$session$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["getCurrentUser"])();
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$OpenEnded$2f$webopen$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("html", {
        lang: "en",
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$OpenEnded$2f$webopen$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("body", {
            children: [
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$OpenEnded$2f$webopen$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("header", {
                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$OpenEnded$2f$webopen$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("nav", {
                        "aria-label": "Main",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$OpenEnded$2f$webopen$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$OpenEnded$2f$webopen$2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$react$2d$server$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["default"], {
                                href: "/",
                                className: "brand",
                                children: "Study Groups"
                            }, void 0, false, {
                                fileName: "[project]/OpenEnded/webopen/app/layout.tsx",
                                lineNumber: 19,
                                columnNumber: 13
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$OpenEnded$2f$webopen$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                className: "spacer"
                            }, void 0, false, {
                                fileName: "[project]/OpenEnded/webopen/app/layout.tsx",
                                lineNumber: 22,
                                columnNumber: 13
                            }, this),
                            user ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$OpenEnded$2f$webopen$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$OpenEnded$2f$webopen$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["Fragment"], {
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$OpenEnded$2f$webopen$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$OpenEnded$2f$webopen$2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$react$2d$server$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["default"], {
                                        href: "/groups/new",
                                        children: "New group"
                                    }, void 0, false, {
                                        fileName: "[project]/OpenEnded/webopen/app/layout.tsx",
                                        lineNumber: 25,
                                        columnNumber: 17
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$OpenEnded$2f$webopen$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        children: user.name
                                    }, void 0, false, {
                                        fileName: "[project]/OpenEnded/webopen/app/layout.tsx",
                                        lineNumber: 26,
                                        columnNumber: 17
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$OpenEnded$2f$webopen$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("form", {
                                        action: __TURBOPACK__imported__module__$5b$project$5d2f$OpenEnded$2f$webopen$2f$app$2f$actions$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["logout"],
                                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$OpenEnded$2f$webopen$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                            type: "submit",
                                            children: "Log out"
                                        }, void 0, false, {
                                            fileName: "[project]/OpenEnded/webopen/app/layout.tsx",
                                            lineNumber: 28,
                                            columnNumber: 19
                                        }, this)
                                    }, void 0, false, {
                                        fileName: "[project]/OpenEnded/webopen/app/layout.tsx",
                                        lineNumber: 27,
                                        columnNumber: 17
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/OpenEnded/webopen/app/layout.tsx",
                                lineNumber: 24,
                                columnNumber: 15
                            }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$OpenEnded$2f$webopen$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$OpenEnded$2f$webopen$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["Fragment"], {
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$OpenEnded$2f$webopen$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$OpenEnded$2f$webopen$2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$react$2d$server$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["default"], {
                                        href: "/login",
                                        children: "Log in"
                                    }, void 0, false, {
                                        fileName: "[project]/OpenEnded/webopen/app/layout.tsx",
                                        lineNumber: 33,
                                        columnNumber: 17
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$OpenEnded$2f$webopen$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$OpenEnded$2f$webopen$2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$react$2d$server$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["default"], {
                                        href: "/register",
                                        children: "Register"
                                    }, void 0, false, {
                                        fileName: "[project]/OpenEnded/webopen/app/layout.tsx",
                                        lineNumber: 34,
                                        columnNumber: 17
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/OpenEnded/webopen/app/layout.tsx",
                                lineNumber: 32,
                                columnNumber: 15
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/OpenEnded/webopen/app/layout.tsx",
                        lineNumber: 18,
                        columnNumber: 11
                    }, this)
                }, void 0, false, {
                    fileName: "[project]/OpenEnded/webopen/app/layout.tsx",
                    lineNumber: 17,
                    columnNumber: 9
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$OpenEnded$2f$webopen$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("main", {
                    children: children
                }, void 0, false, {
                    fileName: "[project]/OpenEnded/webopen/app/layout.tsx",
                    lineNumber: 39,
                    columnNumber: 9
                }, this)
            ]
        }, void 0, true, {
            fileName: "[project]/OpenEnded/webopen/app/layout.tsx",
            lineNumber: 16,
            columnNumber: 7
        }, this)
    }, void 0, false, {
        fileName: "[project]/OpenEnded/webopen/app/layout.tsx",
        lineNumber: 15,
        columnNumber: 5
    }, this);
}
__turbopack_async_result__();
} catch(e) { __turbopack_async_result__(e); } }, false);}),
"[project]/OpenEnded/webopen/app/layout.tsx [app-rsc] (ecmascript, Next.js Server Component)", (function(__turbopack_context__){

__turbopack_context__.n(__turbopack_context__.i("[project]/OpenEnded/webopen/app/layout.tsx [app-rsc] (ecmascript)"));
}),
"[project]/OpenEnded/webopen/db/client.ts [app-rsc] (ecmascript)", ((__turbopack_context__) => {
"use strict";

return __turbopack_context__.a(async (__turbopack_handle_async_dependencies__, __turbopack_async_result__) => { try {
__turbopack_context__.s([
    "client",
    ()=>client,
    "db",
    ()=>db
]);
var __TURBOPACK__imported__module__$5b$externals$5d2f40$electric$2d$sql$2f$pglite__$5b$external$5d$__$2840$electric$2d$sql$2f$pglite$2c$__esm_import$2c$__$5b$project$5d2f$OpenEnded$2f$webopen$2f$node_modules$2f40$electric$2d$sql$2f$pglite$29$__ = __turbopack_context__.i("[externals]/@electric-sql/pglite [external] (@electric-sql/pglite, esm_import, [project]/OpenEnded/webopen/node_modules/@electric-sql/pglite)");
var __TURBOPACK__imported__module__$5b$project$5d2f$OpenEnded$2f$webopen$2f$node_modules$2f$drizzle$2d$orm$2f$pglite$2f$driver$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/OpenEnded/webopen/node_modules/drizzle-orm/pglite/driver.js [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$OpenEnded$2f$webopen$2f$db$2f$schema$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/OpenEnded/webopen/db/schema.ts [app-rsc] (ecmascript)");
var __turbopack_async_dependencies__ = __turbopack_handle_async_dependencies__([
    __TURBOPACK__imported__module__$5b$externals$5d2f40$electric$2d$sql$2f$pglite__$5b$external$5d$__$2840$electric$2d$sql$2f$pglite$2c$__esm_import$2c$__$5b$project$5d2f$OpenEnded$2f$webopen$2f$node_modules$2f40$electric$2d$sql$2f$pglite$29$__,
    __TURBOPACK__imported__module__$5b$project$5d2f$OpenEnded$2f$webopen$2f$node_modules$2f$drizzle$2d$orm$2f$pglite$2f$driver$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__
]);
[__TURBOPACK__imported__module__$5b$externals$5d2f40$electric$2d$sql$2f$pglite__$5b$external$5d$__$2840$electric$2d$sql$2f$pglite$2c$__esm_import$2c$__$5b$project$5d2f$OpenEnded$2f$webopen$2f$node_modules$2f40$electric$2d$sql$2f$pglite$29$__, __TURBOPACK__imported__module__$5b$project$5d2f$OpenEnded$2f$webopen$2f$node_modules$2f$drizzle$2d$orm$2f$pglite$2f$driver$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__] = __turbopack_async_dependencies__.then ? (await __turbopack_async_dependencies__)() : __turbopack_async_dependencies__;
;
;
;
// Keep one PGlite instance even when Next.js hot-reloads in dev.
const g = globalThis;
const client = g.pgliteClient ?? new __TURBOPACK__imported__module__$5b$externals$5d2f40$electric$2d$sql$2f$pglite__$5b$external$5d$__$2840$electric$2d$sql$2f$pglite$2c$__esm_import$2c$__$5b$project$5d2f$OpenEnded$2f$webopen$2f$node_modules$2f40$electric$2d$sql$2f$pglite$29$__["PGlite"]("./data/pgdata");
if ("TURBOPACK compile-time truthy", 1) g.pgliteClient = client;
const db = (0, __TURBOPACK__imported__module__$5b$project$5d2f$OpenEnded$2f$webopen$2f$node_modules$2f$drizzle$2d$orm$2f$pglite$2f$driver$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["drizzle"])(client, {
    schema: __TURBOPACK__imported__module__$5b$project$5d2f$OpenEnded$2f$webopen$2f$db$2f$schema$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__
});
__turbopack_async_result__();
} catch(e) { __turbopack_async_result__(e); } }, false);}),
"[project]/OpenEnded/webopen/db/schema.ts [app-rsc] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "groupMembers",
    ()=>groupMembers,
    "groupMembersRelations",
    ()=>groupMembersRelations,
    "groups",
    ()=>groups,
    "groupsRelations",
    ()=>groupsRelations,
    "sessions",
    ()=>sessions,
    "users",
    ()=>users
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$OpenEnded$2f$webopen$2f$node_modules$2f$drizzle$2d$orm$2f$pg$2d$core$2f$table$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/OpenEnded/webopen/node_modules/drizzle-orm/pg-core/table.js [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$OpenEnded$2f$webopen$2f$node_modules$2f$drizzle$2d$orm$2f$pg$2d$core$2f$columns$2f$serial$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/OpenEnded/webopen/node_modules/drizzle-orm/pg-core/columns/serial.js [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$OpenEnded$2f$webopen$2f$node_modules$2f$drizzle$2d$orm$2f$pg$2d$core$2f$columns$2f$text$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/OpenEnded/webopen/node_modules/drizzle-orm/pg-core/columns/text.js [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$OpenEnded$2f$webopen$2f$node_modules$2f$drizzle$2d$orm$2f$pg$2d$core$2f$columns$2f$integer$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/OpenEnded/webopen/node_modules/drizzle-orm/pg-core/columns/integer.js [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$OpenEnded$2f$webopen$2f$node_modules$2f$drizzle$2d$orm$2f$pg$2d$core$2f$columns$2f$timestamp$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/OpenEnded/webopen/node_modules/drizzle-orm/pg-core/columns/timestamp.js [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$OpenEnded$2f$webopen$2f$node_modules$2f$drizzle$2d$orm$2f$pg$2d$core$2f$unique$2d$constraint$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/OpenEnded/webopen/node_modules/drizzle-orm/pg-core/unique-constraint.js [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$OpenEnded$2f$webopen$2f$node_modules$2f$drizzle$2d$orm$2f$pg$2d$core$2f$checks$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/OpenEnded/webopen/node_modules/drizzle-orm/pg-core/checks.js [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$OpenEnded$2f$webopen$2f$node_modules$2f$drizzle$2d$orm$2f$relations$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/OpenEnded/webopen/node_modules/drizzle-orm/relations.js [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$OpenEnded$2f$webopen$2f$node_modules$2f$drizzle$2d$orm$2f$sql$2f$sql$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/OpenEnded/webopen/node_modules/drizzle-orm/sql/sql.js [app-rsc] (ecmascript)");
;
;
const users = (0, __TURBOPACK__imported__module__$5b$project$5d2f$OpenEnded$2f$webopen$2f$node_modules$2f$drizzle$2d$orm$2f$pg$2d$core$2f$table$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["pgTable"])("users", {
    id: (0, __TURBOPACK__imported__module__$5b$project$5d2f$OpenEnded$2f$webopen$2f$node_modules$2f$drizzle$2d$orm$2f$pg$2d$core$2f$columns$2f$serial$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["serial"])("id").primaryKey(),
    name: (0, __TURBOPACK__imported__module__$5b$project$5d2f$OpenEnded$2f$webopen$2f$node_modules$2f$drizzle$2d$orm$2f$pg$2d$core$2f$columns$2f$text$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["text"])("name").notNull(),
    email: (0, __TURBOPACK__imported__module__$5b$project$5d2f$OpenEnded$2f$webopen$2f$node_modules$2f$drizzle$2d$orm$2f$pg$2d$core$2f$columns$2f$text$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["text"])("email").notNull().unique(),
    passwordHash: (0, __TURBOPACK__imported__module__$5b$project$5d2f$OpenEnded$2f$webopen$2f$node_modules$2f$drizzle$2d$orm$2f$pg$2d$core$2f$columns$2f$text$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["text"])("password_hash").notNull(),
    createdAt: (0, __TURBOPACK__imported__module__$5b$project$5d2f$OpenEnded$2f$webopen$2f$node_modules$2f$drizzle$2d$orm$2f$pg$2d$core$2f$columns$2f$timestamp$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["timestamp"])("created_at").defaultNow().notNull()
});
const sessions = (0, __TURBOPACK__imported__module__$5b$project$5d2f$OpenEnded$2f$webopen$2f$node_modules$2f$drizzle$2d$orm$2f$pg$2d$core$2f$table$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["pgTable"])("sessions", {
    id: (0, __TURBOPACK__imported__module__$5b$project$5d2f$OpenEnded$2f$webopen$2f$node_modules$2f$drizzle$2d$orm$2f$pg$2d$core$2f$columns$2f$text$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["text"])("id").primaryKey(),
    userId: (0, __TURBOPACK__imported__module__$5b$project$5d2f$OpenEnded$2f$webopen$2f$node_modules$2f$drizzle$2d$orm$2f$pg$2d$core$2f$columns$2f$integer$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["integer"])("user_id").notNull().references(()=>users.id, {
        onDelete: "cascade"
    }),
    expiresAt: (0, __TURBOPACK__imported__module__$5b$project$5d2f$OpenEnded$2f$webopen$2f$node_modules$2f$drizzle$2d$orm$2f$pg$2d$core$2f$columns$2f$timestamp$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["timestamp"])("expires_at").notNull()
});
const groups = (0, __TURBOPACK__imported__module__$5b$project$5d2f$OpenEnded$2f$webopen$2f$node_modules$2f$drizzle$2d$orm$2f$pg$2d$core$2f$table$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["pgTable"])("study_groups", {
    id: (0, __TURBOPACK__imported__module__$5b$project$5d2f$OpenEnded$2f$webopen$2f$node_modules$2f$drizzle$2d$orm$2f$pg$2d$core$2f$columns$2f$serial$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["serial"])("id").primaryKey(),
    title: (0, __TURBOPACK__imported__module__$5b$project$5d2f$OpenEnded$2f$webopen$2f$node_modules$2f$drizzle$2d$orm$2f$pg$2d$core$2f$columns$2f$text$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["text"])("title").notNull(),
    course: (0, __TURBOPACK__imported__module__$5b$project$5d2f$OpenEnded$2f$webopen$2f$node_modules$2f$drizzle$2d$orm$2f$pg$2d$core$2f$columns$2f$text$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["text"])("course").notNull(),
    description: (0, __TURBOPACK__imported__module__$5b$project$5d2f$OpenEnded$2f$webopen$2f$node_modules$2f$drizzle$2d$orm$2f$pg$2d$core$2f$columns$2f$text$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["text"])("description").notNull(),
    seatLimit: (0, __TURBOPACK__imported__module__$5b$project$5d2f$OpenEnded$2f$webopen$2f$node_modules$2f$drizzle$2d$orm$2f$pg$2d$core$2f$columns$2f$integer$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["integer"])("seat_limit").notNull(),
    ownerId: (0, __TURBOPACK__imported__module__$5b$project$5d2f$OpenEnded$2f$webopen$2f$node_modules$2f$drizzle$2d$orm$2f$pg$2d$core$2f$columns$2f$integer$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["integer"])("owner_id").notNull().references(()=>users.id, {
        onDelete: "cascade"
    }),
    createdAt: (0, __TURBOPACK__imported__module__$5b$project$5d2f$OpenEnded$2f$webopen$2f$node_modules$2f$drizzle$2d$orm$2f$pg$2d$core$2f$columns$2f$timestamp$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["timestamp"])("created_at").defaultNow().notNull()
}, (t)=>[
        (0, __TURBOPACK__imported__module__$5b$project$5d2f$OpenEnded$2f$webopen$2f$node_modules$2f$drizzle$2d$orm$2f$pg$2d$core$2f$checks$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["check"])("seat_limit_range", __TURBOPACK__imported__module__$5b$project$5d2f$OpenEnded$2f$webopen$2f$node_modules$2f$drizzle$2d$orm$2f$sql$2f$sql$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["sql"]`${t.seatLimit} BETWEEN 2 AND 50`)
    ]);
const groupMembers = (0, __TURBOPACK__imported__module__$5b$project$5d2f$OpenEnded$2f$webopen$2f$node_modules$2f$drizzle$2d$orm$2f$pg$2d$core$2f$table$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["pgTable"])("group_members", {
    id: (0, __TURBOPACK__imported__module__$5b$project$5d2f$OpenEnded$2f$webopen$2f$node_modules$2f$drizzle$2d$orm$2f$pg$2d$core$2f$columns$2f$serial$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["serial"])("id").primaryKey(),
    groupId: (0, __TURBOPACK__imported__module__$5b$project$5d2f$OpenEnded$2f$webopen$2f$node_modules$2f$drizzle$2d$orm$2f$pg$2d$core$2f$columns$2f$integer$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["integer"])("group_id").notNull().references(()=>groups.id, {
        onDelete: "cascade"
    }),
    userId: (0, __TURBOPACK__imported__module__$5b$project$5d2f$OpenEnded$2f$webopen$2f$node_modules$2f$drizzle$2d$orm$2f$pg$2d$core$2f$columns$2f$integer$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["integer"])("user_id").notNull().references(()=>users.id, {
        onDelete: "cascade"
    }),
    joinedAt: (0, __TURBOPACK__imported__module__$5b$project$5d2f$OpenEnded$2f$webopen$2f$node_modules$2f$drizzle$2d$orm$2f$pg$2d$core$2f$columns$2f$timestamp$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["timestamp"])("joined_at").defaultNow().notNull()
}, (t)=>[
        (0, __TURBOPACK__imported__module__$5b$project$5d2f$OpenEnded$2f$webopen$2f$node_modules$2f$drizzle$2d$orm$2f$pg$2d$core$2f$unique$2d$constraint$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["unique"])("one_join_per_user").on(t.groupId, t.userId)
    ]);
const groupsRelations = (0, __TURBOPACK__imported__module__$5b$project$5d2f$OpenEnded$2f$webopen$2f$node_modules$2f$drizzle$2d$orm$2f$relations$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["relations"])(groups, ({ one, many })=>({
        owner: one(users, {
            fields: [
                groups.ownerId
            ],
            references: [
                users.id
            ]
        }),
        members: many(groupMembers)
    }));
const groupMembersRelations = (0, __TURBOPACK__imported__module__$5b$project$5d2f$OpenEnded$2f$webopen$2f$node_modules$2f$drizzle$2d$orm$2f$relations$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["relations"])(groupMembers, ({ one })=>({
        group: one(groups, {
            fields: [
                groupMembers.groupId
            ],
            references: [
                groups.id
            ]
        }),
        user: one(users, {
            fields: [
                groupMembers.userId
            ],
            references: [
                users.id
            ]
        })
    }));
}),
"[project]/OpenEnded/webopen/lib/password.ts [app-rsc] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "hashPassword",
    ()=>hashPassword,
    "verifyPassword",
    ()=>verifyPassword
]);
var __TURBOPACK__imported__module__$5b$externals$5d2f$node$3a$crypto__$5b$external$5d$__$28$node$3a$crypto$2c$__cjs$29$__ = __turbopack_context__.i("[externals]/node:crypto [external] (node:crypto, cjs)");
;
const KEY_LENGTH = 64;
function hashPassword(password) {
    const salt = (0, __TURBOPACK__imported__module__$5b$externals$5d2f$node$3a$crypto__$5b$external$5d$__$28$node$3a$crypto$2c$__cjs$29$__["randomBytes"])(16).toString("hex");
    const hash = (0, __TURBOPACK__imported__module__$5b$externals$5d2f$node$3a$crypto__$5b$external$5d$__$28$node$3a$crypto$2c$__cjs$29$__["scryptSync"])(password, salt, KEY_LENGTH).toString("hex");
    return `${salt}:${hash}`;
}
function verifyPassword(password, stored) {
    const [salt, hash] = stored.split(":");
    if (!salt || !hash) return false;
    const expected = Buffer.from(hash, "hex");
    const actual = (0, __TURBOPACK__imported__module__$5b$externals$5d2f$node$3a$crypto__$5b$external$5d$__$28$node$3a$crypto$2c$__cjs$29$__["scryptSync"])(password, salt, KEY_LENGTH);
    return expected.length === actual.length && (0, __TURBOPACK__imported__module__$5b$externals$5d2f$node$3a$crypto__$5b$external$5d$__$28$node$3a$crypto$2c$__cjs$29$__["timingSafeEqual"])(expected, actual);
}
}),
"[project]/OpenEnded/webopen/lib/session.ts [app-rsc] (ecmascript)", ((__turbopack_context__) => {
"use strict";

return __turbopack_context__.a(async (__turbopack_handle_async_dependencies__, __turbopack_async_result__) => { try {
__turbopack_context__.s([
    "createSession",
    ()=>createSession,
    "destroySession",
    ()=>destroySession,
    "getCurrentUser",
    ()=>getCurrentUser
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$OpenEnded$2f$webopen$2f$node_modules$2f$next$2f$headers$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/OpenEnded/webopen/node_modules/next/headers.js [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$externals$5d2f$node$3a$crypto__$5b$external$5d$__$28$node$3a$crypto$2c$__cjs$29$__ = __turbopack_context__.i("[externals]/node:crypto [external] (node:crypto, cjs)");
var __TURBOPACK__imported__module__$5b$project$5d2f$OpenEnded$2f$webopen$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/OpenEnded/webopen/node_modules/next/dist/server/route-modules/app-page/vendored/rsc/react.js [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$OpenEnded$2f$webopen$2f$node_modules$2f$drizzle$2d$orm$2f$sql$2f$expressions$2f$conditions$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/OpenEnded/webopen/node_modules/drizzle-orm/sql/expressions/conditions.js [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$OpenEnded$2f$webopen$2f$db$2f$client$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/OpenEnded/webopen/db/client.ts [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$OpenEnded$2f$webopen$2f$db$2f$schema$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/OpenEnded/webopen/db/schema.ts [app-rsc] (ecmascript)");
var __turbopack_async_dependencies__ = __turbopack_handle_async_dependencies__([
    __TURBOPACK__imported__module__$5b$project$5d2f$OpenEnded$2f$webopen$2f$db$2f$client$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__
]);
[__TURBOPACK__imported__module__$5b$project$5d2f$OpenEnded$2f$webopen$2f$db$2f$client$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__] = __turbopack_async_dependencies__.then ? (await __turbopack_async_dependencies__)() : __turbopack_async_dependencies__;
;
;
;
;
;
;
const COOKIE = "sid";
const DAYS = 7;
const sha256 = (text)=>(0, __TURBOPACK__imported__module__$5b$externals$5d2f$node$3a$crypto__$5b$external$5d$__$28$node$3a$crypto$2c$__cjs$29$__["createHash"])("sha256").update(text).digest("hex");
async function createSession(userId) {
    const token = (0, __TURBOPACK__imported__module__$5b$externals$5d2f$node$3a$crypto__$5b$external$5d$__$28$node$3a$crypto$2c$__cjs$29$__["randomBytes"])(32).toString("hex");
    const expires = new Date(Date.now() + DAYS * 24 * 60 * 60 * 1000);
    // Only the hash of the token is stored in the database.
    await __TURBOPACK__imported__module__$5b$project$5d2f$OpenEnded$2f$webopen$2f$db$2f$client$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["db"].insert(__TURBOPACK__imported__module__$5b$project$5d2f$OpenEnded$2f$webopen$2f$db$2f$schema$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["sessions"]).values({
        id: sha256(token),
        userId,
        expiresAt: expires
    });
    (await (0, __TURBOPACK__imported__module__$5b$project$5d2f$OpenEnded$2f$webopen$2f$node_modules$2f$next$2f$headers$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["cookies"])()).set(COOKIE, token, {
        httpOnly: true,
        sameSite: "lax",
        secure: ("TURBOPACK compile-time value", "development") === "production",
        path: "/",
        expires
    });
}
const getCurrentUser = (0, __TURBOPACK__imported__module__$5b$project$5d2f$OpenEnded$2f$webopen$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["cache"])(async ()=>{
    const token = (await (0, __TURBOPACK__imported__module__$5b$project$5d2f$OpenEnded$2f$webopen$2f$node_modules$2f$next$2f$headers$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["cookies"])()).get(COOKIE)?.value;
    if (!token) return null;
    const [row] = await __TURBOPACK__imported__module__$5b$project$5d2f$OpenEnded$2f$webopen$2f$db$2f$client$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["db"].select({
        id: __TURBOPACK__imported__module__$5b$project$5d2f$OpenEnded$2f$webopen$2f$db$2f$schema$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["users"].id,
        name: __TURBOPACK__imported__module__$5b$project$5d2f$OpenEnded$2f$webopen$2f$db$2f$schema$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["users"].name
    }).from(__TURBOPACK__imported__module__$5b$project$5d2f$OpenEnded$2f$webopen$2f$db$2f$schema$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["sessions"]).innerJoin(__TURBOPACK__imported__module__$5b$project$5d2f$OpenEnded$2f$webopen$2f$db$2f$schema$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["users"], (0, __TURBOPACK__imported__module__$5b$project$5d2f$OpenEnded$2f$webopen$2f$node_modules$2f$drizzle$2d$orm$2f$sql$2f$expressions$2f$conditions$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["eq"])(__TURBOPACK__imported__module__$5b$project$5d2f$OpenEnded$2f$webopen$2f$db$2f$schema$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["sessions"].userId, __TURBOPACK__imported__module__$5b$project$5d2f$OpenEnded$2f$webopen$2f$db$2f$schema$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["users"].id)).where((0, __TURBOPACK__imported__module__$5b$project$5d2f$OpenEnded$2f$webopen$2f$node_modules$2f$drizzle$2d$orm$2f$sql$2f$expressions$2f$conditions$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["and"])((0, __TURBOPACK__imported__module__$5b$project$5d2f$OpenEnded$2f$webopen$2f$node_modules$2f$drizzle$2d$orm$2f$sql$2f$expressions$2f$conditions$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["eq"])(__TURBOPACK__imported__module__$5b$project$5d2f$OpenEnded$2f$webopen$2f$db$2f$schema$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["sessions"].id, sha256(token)), (0, __TURBOPACK__imported__module__$5b$project$5d2f$OpenEnded$2f$webopen$2f$node_modules$2f$drizzle$2d$orm$2f$sql$2f$expressions$2f$conditions$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["gt"])(__TURBOPACK__imported__module__$5b$project$5d2f$OpenEnded$2f$webopen$2f$db$2f$schema$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["sessions"].expiresAt, new Date())));
    return row ?? null;
});
async function destroySession() {
    const jar = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$OpenEnded$2f$webopen$2f$node_modules$2f$next$2f$headers$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["cookies"])();
    const token = jar.get(COOKIE)?.value;
    if (token) await __TURBOPACK__imported__module__$5b$project$5d2f$OpenEnded$2f$webopen$2f$db$2f$client$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["db"].delete(__TURBOPACK__imported__module__$5b$project$5d2f$OpenEnded$2f$webopen$2f$db$2f$schema$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["sessions"]).where((0, __TURBOPACK__imported__module__$5b$project$5d2f$OpenEnded$2f$webopen$2f$node_modules$2f$drizzle$2d$orm$2f$sql$2f$expressions$2f$conditions$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["eq"])(__TURBOPACK__imported__module__$5b$project$5d2f$OpenEnded$2f$webopen$2f$db$2f$schema$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["sessions"].id, sha256(token)));
    jar.delete(COOKIE);
}
__turbopack_async_result__();
} catch(e) { __turbopack_async_result__(e); } }, false);}),
];

//# sourceMappingURL=%5Broot-of-the-server%5D__04895198d9rfq._.js.map