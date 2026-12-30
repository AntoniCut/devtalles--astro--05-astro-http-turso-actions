/*
    *  -----------------------------------------------------------------------------  *
    *  -----  get-likes.action.ts  --  /src/actions/posts/get-likes.action.ts  -----  *
    *  -----------------------------------------------------------------------------  *
 */

import { defineAction } from "astro:actions";
import { z } from "astro/zod";
import { readPostLikes } from "@/src/actions/posts/post-likes.helpers";


/**
 * -------------------------------------------
 * -----  `getLikes = defineAction({})`  -----
 * -------------------------------------------
 * - Devuelve los likes actuales de un post.
 */
export const getLikes = defineAction({

    accept: "json",

    //  -----  validar el id del post  -----
    input: z.string(),

    //  -----  lee los likes del post indicado en astro db  -----
    handler: async (postId) => {

        /** - `likes actuales del post` */
        const { likes } = await readPostLikes(postId);

        //  -----  devolver los likes guardados  -----
        return {
            likes,
        };
    },
});
