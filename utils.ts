import {fromPromise} from "rxjs/internal/observable/innerFrom";
import {map} from "rxjs";

export function fetchInput(url: string) {
    return fromPromise(fetch(url, {
        "headers": {
            "accept": "text/html,application/xhtml+xml,application/xml;q=0.9,image/jxl,image/avif,image/webp,image/apng,*/*;q=0.8,application/signed-exchange;v=b3;q=0.7",
            "accept-language": "hu-HU,hu;q=0.9,en-US;q=0.8,en;q=0.7",
            "cache-control": "no-cache",
            "pragma": "no-cache",
            "priority": "u=0, i",
            "upgrade-insecure-requests": "1",
            "Cookie": `session=${process.env.SESSION_TOKEN};`
        },
        "referrer": `${url}`,
        "body": null,
        "method": "GET",
        "mode": "cors",
        "credentials": "include"
    }).then((resp) => resp.text())).pipe(
        map((input) => input.split('\n').map((act) => +act)),
    );
}
