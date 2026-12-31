import { useEffect, useRef, useState } from "react";

export type SearchItem = {
  slug: string;
  data: any;
  excerpt?: string;
};

interface Props {
  searchList: SearchItem[];
}

interface SearchResult {
  item: SearchItem;
  refIndex: number;
}

export default function SearchBar({ searchList }: Props) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [inputVal, setInputVal] = useState("");
  const [searchResults, setSearchResults] = useState<SearchResult[] | null>(
    null
  );

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setInputVal(e.currentTarget.value);
  };

  // Lazy-load Fuse.js on the client to avoid adding it to the main bundle.
  const [fuse, setFuse] = useState<any | null>(null);
  useEffect(() => {
    let mounted = true;
    (async () => {
      const FuseModule = (await import("fuse.js")).default;
      if (!mounted) return;
      const f = new FuseModule(searchList as any, {
        keys: ["data.title", "data.description", "excerpt", "data.categories", "data.tags"],
        includeMatches: true,
        minMatchCharLength: 3,
        ignoreLocation: true,
        threshold: 0.4,
      });
      setFuse(f);
    })();
    return () => {
      mounted = false;
    };
  }, [searchList]);

  useEffect(() => {
    const searchUrl = new URLSearchParams(window.location.search);
    const searchStr = searchUrl.get("q");
    if (searchStr) setInputVal(searchStr);

    setTimeout(function () {
      inputRef.current!.selectionStart = inputRef.current!.selectionEnd =
        searchStr?.length || 0;
    }, 50);
  }, []);

  useEffect(() => {
    let inputResult = [];
    if (inputVal.length > 2 && fuse) {
      inputResult = fuse.search(inputVal);
    }
    setSearchResults(inputResult);

    // Update search string in URL
    if (inputVal.length > 0) {
      const searchParams = new URLSearchParams(window.location.search);
      searchParams.set("q", inputVal);
      const newRelativePathQuery =
        window.location.pathname + "?" + searchParams.toString();
      history.replaceState(history.state, "", newRelativePathQuery);
    } else {
      history.replaceState(history.state, "", window.location.pathname);
    }
  }, [inputVal, fuse]);

  return (
    <div className="min-h-[45vh]">
      <input
        className="form-input w-full text-center text-dark dark:bg-theme-dark dark:text-theme-light dark:placeholder-gray-400"
        placeholder="Teclea aquí para buscar"
        type="text"
        name="search"
        value={inputVal}
        onChange={handleChange}
        autoComplete="off"
        autoFocus
        ref={inputRef}
      />

      {inputVal.length > 1 && (
        <div className="my-6 text-center">
          {searchResults?.length}
          {searchResults?.length && searchResults?.length === 1
            ? " resultat"
            : " resultats"}{" "}
          per a <span className="font-bold">"{inputVal}"</span>
        </div>
      )}

      <div className="post-cover-grid">
        {searchResults?.map(({ item }) => {
          const imageSrc = item.data.image?.src as string | undefined;
          return (
            <article key={item.slug} data-post-slug={item.slug}>
              <a
                href={`${import.meta.env.BASE_URL}${item.slug}`}
                className="post-cover-card"
                aria-label={`Llegir article: ${item.data.title}`}
              >
                {imageSrc ? (
                    <img
                      className="post-cover-image"
                      src={imageSrc}
                      alt={item.data.title}
                      width={item.data.image.width}
                      height={item.data.image.height}
                      loading="lazy"
                    />
                  ) : (
                    <div className="post-cover-placeholder" aria-hidden>
                      {item.data.title.slice(0, 1).toUpperCase()}
                    </div>
                  )}
                <div className="post-cover-caption">
                  <h3 className="post-cover-title">{item.data.title}</h3>
                  {item.data.description && (
                    <p className="post-cover-description">{item.data.description}</p>
                  )}
                </div>
              </a>
            </article>
          );
        })}
      </div>
    </div>
  );
}
