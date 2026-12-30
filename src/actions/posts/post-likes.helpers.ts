/*
    *  ---------------------------------------------------------------------------------  *
    *  -----  post-likes.helpers.ts  --  /src/actions/posts/post-likes.helpers.ts  -----  *
    *  ---------------------------------------------------------------------------------  *
 */

import { db, eq, Posts } from "astro:db";


/**
 * --------------------------------------------
 * -----  interface  -  `PostLikesState`  -----
 * --------------------------------------------
 * - `estado de likes de un post en turso`
 */
export interface PostLikesState {
    /** - `número de likes` */
    likes: number;

    /** - `true si el post ya existe` */
    exists: boolean;
}

/**
 * -------------------------------------
 * -----  `readPostLikes(postId)`  -----
 * -------------------------------------
 * - Lee los likes de un post en la tabla Posts.
 */
export const readPostLikes = async (postId: string): Promise<PostLikesState> => {

    /** - `fila del post, si ya existe en turso` */
    const [post] = await db
        .select()
        .from(Posts)
        .where(eq(Posts.id, postId))
        .limit(1);

    //  -----  si el post no existe, devolver cero likes  -----
    if (!post) {
        //  -----  devolver cero likes  -----
        return {
            likes: 0,
            exists: false,
        };
    }

    //  -----  devolver los likes guardados  -----
    return {
        likes: post.likes,
        exists: true,
    };
};



/**
 * ------------------------------------------------------
 * -----  `incrementPostLikes(postId, increment)`  -----
 * ------------------------------------------------------
 * - Incrementa los likes de un post en Turso y crea la fila si no existe.
 */
export const incrementPostLikes = async (postId: string, increment: number): Promise<number> => {

    /** - `likes actuales y si el post ya existe` */
    const { likes, exists } = await readPostLikes(postId);

    //  -----  si el post no existe, crear la fila  -----
    if (!exists) {
        /**
         * --------------------------
         * -----  `newPost {}`  -----
         * --------------------------
         * - `fila nueva para un slug que aún no está en turso`
         */
        const newPost = {
            id: postId,
            title: "Post not found",
            likes: 0,
        };

        //  -----  crear la fila del post  -----
        await db.insert(Posts).values(newPost);
    }

    /** - `likes tras sumar el incremento` */
    const nextLikes = likes + increment;

    //  -----  guardar los likes actualizados  -----
    await db
        .update(Posts)
        .set({ likes: nextLikes })
        .where(eq(Posts.id, postId));

    //  -----  devolver los likes actualizados  -----
    return nextLikes;
};
