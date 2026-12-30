/*
    *  ---------------------------------------------------------------------------------------------  *
    *  -----  update-like-count.action.ts  --  /src/actions/posts/update-like-count.action.ts  -----  *
    *  ---------------------------------------------------------------------------------------------  *
 */

import { defineAction } from "astro:actions";
import { z } from "astro/zod";
import { incrementPostLikes } from "@/src/actions/posts/post-likes.helpers";


/**
 * --------------------------------------------------
 * -----  `updateLikeCount = defineAction({})`  -----
 * --------------------------------------------------
 * - Incrementa los likes de un post en Astro DB.
 */
export const updateLikeCount = defineAction({

    accept: "json",

    //  -----  validar el id del post y el incremento  -----
    input: z.object({
        /** - `id del post` */
        postId: z.string(),

        /** - `incremento de likes` */
        increment: z.number(),
    }),

    //  -----  suma el incremento y crea el post si no existe  -----
    handler: async ({ postId, increment }) => {

        /** - `likes persistidos después del incremento` */
        const likes = await incrementPostLikes(postId, increment);

        //  -----  devolver los likes actualizados  -----
        return {
            likes,
        };
    },
});
