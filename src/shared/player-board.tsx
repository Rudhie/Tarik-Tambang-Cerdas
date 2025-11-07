import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default function PlayerBoard() {
    return (
        <Card>
        <CardHeader>
          <CardTitle className='text-center'>
            <div className='text-2xl'>4 x 10 = ?</div>
            <div className='text-2xl'>--</div>
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className='grid grid-cols-3 gap-4'>
          <Button>1</Button>
          <Button>2</Button>
          <Button>3</Button>
          <Button>4</Button>
          <Button>5</Button>
          <Button>6</Button>
          <Button>7</Button>
          <Button>8</Button>
          <Button>9</Button>
          <Button>C</Button>
          <Button>0</Button>
          <Button>=</Button>
          </div>
        </CardContent>
      </Card>
    );
}