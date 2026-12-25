package app.moa.client;

import java.net.URI;
import java.net.URLDecoder;
import java.net.URLEncoder;
import java.nio.charset.StandardCharsets;
import java.util.Locale;
import java.util.regex.Matcher;
import java.util.regex.Pattern;

/** Navigation decisions are based on parsed URLs, never visual theme labels. */
public final class UrlPolicy {
    private static final Pattern MOBILE_READING = Pattern.compile(
            "(/(?:board|mini|person)/[A-Za-z0-9_]{1,80})(?:/[1-9][0-9]{0,18})?/?");
    private static final Pattern MOBILE_EDITOR = Pattern.compile(
            "/(?:(mini|person)/)?(?:write|modify)/([A-Za-z0-9_]{1,80})(?:/(?:modify/)?[1-9][0-9]{0,18})?/?");
    private UrlPolicy() {}

    static boolean isMobileEditorPath(String path) {
        return path != null && MOBILE_EDITOR.matcher(path).matches();
    }

    public static boolean isEditorPage(String value) {
        if (!isDcHttps(value)) return false;
        try {
            URI uri = URI.create(value);
            String host = uri.getHost().toLowerCase(Locale.ROOT);
            String path = uri.getRawPath();
            if ("m.dcinside.com".equals(host)) return isMobileEditorPath(path);
            return "gall.dcinside.com".equals(host) && path != null
                    && path.matches("^/(?:mgallery/|mini/|person/)?board/(?:write|modify)/?$");
        } catch (RuntimeException ex) { return false; }
    }

    /** Gallery list path for a supported mobile list, article or editor. */
    static String mobileBoardPath(String rawPath) {
        if (rawPath == null) return null;
        Matcher editor = MOBILE_EDITOR.matcher(rawPath);
        if (editor.matches()) {
            String kind = editor.group(1) == null ? "board" : editor.group(1);
            return "/" + kind + "/" + editor.group(2);
        }
        Matcher reading = MOBILE_READING.matcher(rawPath);
        return reading.matches() ? reading.group(1) : null;
    }

    public static boolean isDcHttps(String value) {
        try {
            URI uri = URI.create(value);
            String host = uri.getHost();
            return "https".equalsIgnoreCase(uri.getScheme()) && uri.getRawUserInfo() == null
                && (uri.getPort() == -1 || uri.getPort() == 443) && host != null
                && (host.equalsIgnoreCase("dcinside.com") || host.toLowerCase(Locale.ROOT).endsWith(".dcinside.com"));
        } catch (RuntimeException ex) { return false; }
    }

    public static boolean canTheme(String value) {
        if (!isDcHttps(value)) return false;
        URI uri = URI.create(value);
        String host = uri.getHost().toLowerCase(Locale.ROOT);
        String path = uri.getPath();
        if (!"m.dcinside.com".equals(host)) return false;
        return path != null && (path.startsWith("/board/") || path.startsWith("/mini/")
            || path.startsWith("/person/") || path.startsWith("/write/")
            || path.startsWith("/modify/") || path.startsWith("/search"));
    }

    public static boolean isSearchPage(String value) {
        if (!isDcHttps(value)) return false;
        URI uri = URI.create(value);
        return "search.dcinside.com".equalsIgnoreCase(uri.getHost())
                || "m.dcinside.com".equalsIgnoreCase(uri.getHost()) && uri.getPath() != null && uri.getPath().matches("/search(?:/(?:search_main|gall_name|gall_content|movie))?/?");
    }

    /** Known reading/search routes only. Writers, account pages and arbitrary redirects stay untouched. */
    public static String mobileReadingUrl(String value) {
        if (!isDcHttps(value)) return null;
        try {
            URI uri = URI.create(value);String host = uri.getHost().toLowerCase(Locale.ROOT), path = uri.getRawPath();
            if (host.equals("search.dcinside.com") && path != null && path.matches("/(?:combine|gallery)/q/[^/]+/?")) {
                String segment = path.replaceFirst("^/(?:combine|gallery)/q/", "").replaceFirst("/$", "");
                // DC search encodes non-ASCII UTF-8 bytes as .XX in the path; literal plus is part of the term (e.g. C++).
                String query = decodeDcSearchSegment(segment);
                if (query == null || query.length() > 200 || query.matches("(?s).*[\\x00-\\x1f\\x7f].*")) return null;
                return "https://m.dcinside.com/search?keyword=" + URLEncoder.encode(query,"UTF-8").replace("+","%20");
            }
            if (host.equals("m.dcinside.com") && path != null && (MOBILE_READING.matcher(path).matches() || path.matches("/search(?:/(?:search_main|gall_name|gall_content|movie))?/?"))) return value;
            if (!host.equals("gall.dcinside.com") || path == null || !path.matches("/(?:mgallery/|mini/|person/)?board/(?:lists|view)/?")) return null;
            String id = galleryId(value), no = null;
            if (id.isEmpty()) return null;
            boolean view = path.matches(".*/view/?");StringBuilder filters = new StringBuilder();
            boolean hasRecommend = false, exceptionRecommend = false;
            if (uri.getRawQuery() != null) for (String part : uri.getRawQuery().split("&")) {
                String[] field = part.split("=",2);String key = URLDecoder.decode(field[0],"UTF-8"), entry = field.length == 2 ? URLDecoder.decode(field[1],"UTF-8") : "";
                if (key.equals("no")) { if (no != null || !entry.matches("[1-9][0-9]{0,18}")) return null; no=entry; }
                else if (key.equals("exception_mode") && entry.equals("recommend")) { exceptionRecommend = true; }
                else if (key.matches("page|headid|recommend|notice|s_type|serval|s_pos|lsort|comment|cpage|csort")) {
                    if (entry.length()>2000 || entry.matches("(?s).*[\\x00-\\x1f\\x7f].*")) return null;
                    if (key.equals("recommend")) hasRecommend = true;
                    filters.append(filters.length()==0?'?':'&').append(key).append('=').append(URLEncoder.encode(entry,"UTF-8").replace("+","%20"));
                }
            }
            if (exceptionRecommend && !hasRecommend) {
                filters.append(filters.length()==0?'?':'&').append("recommend=1");
            }
            if (view && no == null) return null;
            String kind = path.startsWith("/mini/") ? "mini" : path.startsWith("/person/") ? "person" : "board";
            String fragment = view && "comment_box".equals(uri.getRawFragment()) ? "#comment_box" : "";
            return "https://m.dcinside.com/"+kind+"/"+id+(view?"/"+no:"")+filters+fragment;
        } catch (Exception invalid) { return null; }
    }

    public static String galleryId(String value) {
        if (!isDcHttps(value)) return "";
        URI uri = URI.create(value);
        String path = uri.getPath() == null ? "" : uri.getPath();
        if ("m.dcinside.com".equalsIgnoreCase(uri.getHost())) {
            String board = mobileBoardPath(uri.getRawPath());
            return board == null ? "" : board.substring(board.lastIndexOf('/') + 1);
        }
        if (!"gall.dcinside.com".equalsIgnoreCase(uri.getHost())
                || !path.matches("^/(?:mgallery/|mini/|person/)?board/(?:lists|view|write|modify)/?$")) return "";
        String query = uri.getRawQuery();
        String result = null;
        if (query != null) {
            for (String item : query.split("&")) {
                String[] pair = item.split("=", 2);
                try {
                    if (pair.length == 2 && "id".equals(URLDecoder.decode(pair[0], "UTF-8"))) {
                        if (result != null) return "";
                        String id = URLDecoder.decode(pair[1], "UTF-8");
                        if (!validId(id)) return "";
                        result = id;
                    }
                } catch (Exception invalidQuery) { return ""; }
            }
        }
        return result == null ? "" : result;
    }

    public static boolean validId(String id) {
        return id != null && id.matches("[A-Za-z0-9_]{1,80}");
    }

    private static String decodeDcSearchSegment(String segment) {
        try {
            String decoded = URLDecoder.decode(segment.replace("+", "%2B"), "UTF-8");
            if (!decoded.contains(".")) return decoded;
            java.io.ByteArrayOutputStream out = new java.io.ByteArrayOutputStream();
            int i = 0, len = decoded.length();
            boolean changed = false;
            while (i < len) {
                if (decoded.charAt(i) == '.' && i + 2 < len) {
                    int hi = Character.digit(decoded.charAt(i + 1), 16);
                    int lo = Character.digit(decoded.charAt(i + 2), 16);
                    if (hi >= 0 && lo >= 0 && (hi >= 8 || (i + 3 < len && decoded.charAt(i + 3) == '.') || hi == 2)) {
                        // Collect consecutive .XX hex byte sequences and verify strict UTF-8.
                        int j = i;
                        java.io.ByteArrayOutputStream chunk = new java.io.ByteArrayOutputStream();
                        while (j + 2 < len && decoded.charAt(j) == '.') {
                            int h = Character.digit(decoded.charAt(j + 1), 16);
                            int l = Character.digit(decoded.charAt(j + 2), 16);
                            if (h < 0 || l < 0) break;
                            chunk.write((h << 4) | l);
                            j += 3;
                        }
                        byte[] bytes = chunk.toByteArray();
                        if (bytes.length > 0 && validDcDotBytes(bytes)) {
                            out.write(bytes, 0, bytes.length);
                            changed = true;
                            i = j;
                            continue;
                        }
                    }
                }
                byte[] utf8 = String.valueOf(decoded.charAt(i)).getBytes(StandardCharsets.UTF_8);
                out.write(utf8, 0, utf8.length);
                i++;
            }
            return changed ? new String(out.toByteArray(), StandardCharsets.UTF_8) : decoded;
        } catch (Exception invalid) { return null; }
    }

    private static boolean validDcDotBytes(byte[] bytes) {
        boolean hasNonAsciiOrSpace = false;
        for (byte b : bytes) {
            int unsigned = b & 0xFF;
            if (unsigned >= 0x80 || unsigned == 0x20 || unsigned == 0x2B || unsigned == 0x25) hasNonAsciiOrSpace = true;
        }
        if (!hasNonAsciiOrSpace) return false;
        try {
            java.nio.charset.CharsetDecoder decoder = StandardCharsets.UTF_8.newDecoder()
                    .onMalformedInput(java.nio.charset.CodingErrorAction.REPORT)
                    .onUnmappableCharacter(java.nio.charset.CodingErrorAction.REPORT);
            decoder.decode(java.nio.ByteBuffer.wrap(bytes));
            return true;
        } catch (Exception malformed) { return false; }
    }

    public static boolean isAuthenticationPage(String value) {
        if (!isDcHttps(value)) return false;
        URI uri = URI.create(value);
        String host = uri.getHost().toLowerCase(Locale.ROOT);
        String path = uri.getPath() == null ? "" : uri.getPath();
        return "msign.dcinside.com".equals(host) || "sign.dcinside.com".equals(host)
            || path.startsWith("/auth/") || path.equals("/logout") || path.startsWith("/logout/");
    }

}
