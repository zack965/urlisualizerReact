import { useState, type ChangeEvent, type KeyboardEvent } from "react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  Table,
  TableHeader,
  TableRow,
  TableHead,
  TableBody,
  TableCell,
} from "@/components/ui/table";
import { Alert, AlertDescription } from "@/components/ui/alert";

interface QueryParam {
  key: string;
  value: string;
}

interface ParsedUrl {
  href: string;
  protocol: string;
  username: string;
  password: string;
  host: string;
  hostname: string;
  port: string;
  origin: string;
  pathname: string;
  pathSegments: string[];
  search: string;
  queryParams: QueryParam[];
  hash: string;
}

interface InfoRowProps {
  label: string;
  value: string;
}

function parseUrl(rawInput: string): ParsedUrl {
  let input = rawInput.trim();
  if (!/^[a-zA-Z]+:\/\//.test(input)) {
    input = "https://" + input;
  }

  const u = new URL(input);

  const queryParams: QueryParam[] = [];
  u.searchParams.forEach((value, key) => {
    queryParams.push({ key, value });
  });

  const pathSegments: string[] = u.pathname
    .split("/")
    .filter((seg): seg is string => seg.length > 0);

  return {
    href: u.href,
    protocol: u.protocol.replace(":", ""),
    username: u.username,
    password: u.password,
    host: u.host,
    hostname: u.hostname,
    port: u.port || "(default)",
    origin: u.origin,
    pathname: u.pathname,
    pathSegments,
    search: u.search,
    queryParams,
    hash: u.hash,
  };
}

function InfoRow({ label, value }: InfoRowProps) {
  return (
    <div className="flex flex-col">
      <span className="text-xs text-gray-500">{label}</span>
      <span className="text-gray-800 font-mono text-sm break-all">{value}</span>
    </div>
  );
}

function App() {
  const [url, setUrl] = useState<string>("");
  const [parsed, setParsed] = useState<ParsedUrl | null>(null);
  const [error, setError] = useState<string>("");

  const analyzeUrl = (): void => {
    setError("");
    setParsed(null);

    if (!url.trim()) {
      setError("Please enter a URL.");
      return;
    }

    try {
      const result = parseUrl(url);
      setParsed(result);
    } catch {
      setError("Invalid URL. Please check the format and try again.");
    }
  };

  const handleInputChange = (e: ChangeEvent<HTMLInputElement>): void => {
    setUrl(e.target.value);
  };

  const handleKeyDown = (e: KeyboardEvent<HTMLInputElement>): void => {
    if (e.key === "Enter") {
      analyzeUrl();
    }
  };

  return (
    <div className="w-full min-h-screen bg-gray-50 p-6">
      <div className="max-w-3xl mx-auto">
        <h1 className="text-2xl font-bold text-gray-800 mb-4">URL Analyzer</h1>

        {/* Input + Button */}
        <div className="flex gap-2 mb-6">
          <Input
            type="text"
            value={url}
            onChange={handleInputChange}
            onKeyDown={handleKeyDown}
            placeholder="Enter a URL, e.g. https://example.com/path?foo=bar#section"
          />
          <Button onClick={analyzeUrl}>Analyze</Button>
        </div>

        {/* Error */}
        {error && (
          <Alert variant="destructive" className="mb-6">
            <AlertDescription>{error}</AlertDescription>
          </Alert>
        )}

        {/* Results */}
        {parsed && (
          <div className="space-y-6">
            {/* Overview */}
            <Card>
              <CardHeader>
                <CardTitle>Overview</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm">
                  <InfoRow label="Full URL" value={parsed.href} />
                  <InfoRow label="Origin" value={parsed.origin} />
                  <InfoRow label="Protocol" value={parsed.protocol} />
                  <InfoRow label="Host" value={parsed.host} />
                  <InfoRow label="Hostname" value={parsed.hostname} />
                  <InfoRow label="Port" value={parsed.port} />
                  {parsed.username && (
                    <InfoRow label="Username" value={parsed.username} />
                  )}
                  {parsed.password && (
                    <InfoRow label="Password" value={parsed.password} />
                  )}
                </div>
              </CardContent>
            </Card>

            {/* Path */}
            <Card>
              <CardHeader>
                <CardTitle>Path</CardTitle>
              </CardHeader>
              <CardContent>
                <InfoRow label="Full Pathname" value={parsed.pathname || "/"} />
                {parsed.pathSegments.length > 0 ? (
                  <div className="mt-3">
                    <p className="text-xs text-gray-500 mb-2">Segments</p>
                    <div className="flex flex-wrap gap-2">
                      {parsed.pathSegments.map((seg: string, idx: number) => (
                        <Badge key={idx} variant="secondary">
                          /{seg}
                        </Badge>
                      ))}
                    </div>
                  </div>
                ) : (
                  <p className="text-sm text-gray-400 mt-2">No path segments</p>
                )}
              </CardContent>
            </Card>

            {/* Query Params */}
            <Card>
              <CardHeader>
                <CardTitle>Query Parameters</CardTitle>
              </CardHeader>
              <CardContent>
                <InfoRow
                  label="Raw Query String"
                  value={parsed.search || "(none)"}
                />
                {parsed.queryParams.length > 0 ? (
                  <div className="mt-3 overflow-x-auto">
                    <Table>
                      <TableHeader>
                        <TableRow>
                          <TableHead>Key</TableHead>
                          <TableHead>Value</TableHead>
                        </TableRow>
                      </TableHeader>
                      <TableBody>
                        {parsed.queryParams.map(
                          (param: QueryParam, idx: number) => (
                            <TableRow key={idx}>
                              <TableCell className="font-medium">
                                {param.key}
                              </TableCell>
                              <TableCell className="break-all text-gray-600">
                                {param.value}
                              </TableCell>
                            </TableRow>
                          ),
                        )}
                      </TableBody>
                    </Table>
                  </div>
                ) : (
                  <p className="text-sm text-gray-400 mt-2">
                    No query parameters
                  </p>
                )}
              </CardContent>
            </Card>

            {/* Hash */}
            <Card>
              <CardHeader>
                <CardTitle>Hash / Fragment</CardTitle>
              </CardHeader>
              <CardContent>
                <InfoRow label="Hash" value={parsed.hash || "(none)"} />
              </CardContent>
            </Card>
          </div>
        )}
      </div>
    </div>
  );
}

export default App;
